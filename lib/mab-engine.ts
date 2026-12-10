/**
 * Multi-Armed Bandit Engine (Thompson Sampling)
 * 
 * Phase 1: Observation mode — logs decisions but doesn't override the keyword router.
 * Phase 2: Active mode — selects persona based on learned performance.
 * 
 * Each "arm" corresponds to a board member persona.
 * Rewards are based on user engagement: continued conversation, contact form fill, etc.
 * 
 * Uses Beta distributions for Thompson Sampling — mathematically elegant
 * and naturally balances exploration vs. exploitation.
 */

// ─── Types ───────────────────────────────────────────────────────────

export interface ArmState {
    id: string;          // Board member ID
    alpha: number;       // Success count + 1 (Beta distribution param)
    beta: number;        // Failure count + 1 (Beta distribution param)
    totalPulls: number;  // Total times this arm was selected
    totalReward: number; // Cumulative reward
}

export interface MABState {
    arms: ArmState[];
    totalDecisions: number;
    mode: 'observation' | 'active';
    activationThreshold: number;  // Decisions needed before switching to active
    createdAt: string;
    updatedAt: string;
}

export interface MABDecision {
    selectedArmId: string;
    sampledValues: Record<string, number>;
    mode: 'observation' | 'active';
    timestamp: string;
}

// ─── Reward Signals ──────────────────────────────────────────────────

export const REWARD_SIGNALS = {
    CONTINUED_CONVERSATION: 0.3,  // User sent another message
    LONG_CONVERSATION: 0.5,       // 5+ messages in session
    CONTACT_FORM_FILLED: 1.0,     // User filled out contact form
    CONSULTATION_BOOKED: 1.0,     // User booked a consultation
    BOUNCED: 0.0,                 // User left after one message
} as const;

// ─── MAB Engine ──────────────────────────────────────────────────────

export class MABEngine {
    private state: MABState;

    constructor(armIds: string[], activationThreshold = 500) {
        this.state = {
            arms: armIds.map(id => ({
                id,
                alpha: 1,  // Prior: Beta(1,1) = uniform
                beta: 1,
                totalPulls: 0,
                totalReward: 0,
            })),
            totalDecisions: 0,
            mode: 'observation',
            activationThreshold,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
    }

    /**
     * Load state from a serialized JSON string (e.g., from database).
     */
    static fromJSON(json: string): MABEngine {
        const engine = new MABEngine([]);
        engine.state = JSON.parse(json);
        return engine;
    }

    /**
     * Serialize state to JSON for persistence.
     */
    toJSON(): string {
        return JSON.stringify(this.state);
    }

    /**
     * Sample from a Beta distribution using the Jöhnk algorithm.
     * This is the core of Thompson Sampling.
     */
    private sampleBeta(alpha: number, beta: number): number {
        const u = Math.random();
        const v = Math.random();

        const x = Math.pow(u, 1 / alpha);
        const y = Math.pow(v, 1 / beta);

        // Rejection sampling
        if (x + y <= 1) {
            return x / (x + y);
        }

        // Retry if rejected (simple recursive approach)
        return this.sampleBeta(alpha, beta);
    }

    /**
     * Select the best arm using Thompson Sampling.
     * Samples from each arm's Beta distribution and picks the highest.
     */
    selectArm(): MABDecision {
        const sampledValues: Record<string, number> = {};
        let bestArmId = this.state.arms[0]?.id || '';
        let bestValue = -1;

        for (const arm of this.state.arms) {
            const sample = this.sampleBeta(arm.alpha, arm.beta);
            sampledValues[arm.id] = sample;

            if (sample > bestValue) {
                bestValue = sample;
                bestArmId = arm.id;
            }
        }

        this.state.totalDecisions++;
        const selectedArm = this.state.arms.find(a => a.id === bestArmId);
        if (selectedArm) {
            selectedArm.totalPulls++;
        }

        // Check if we should switch to active mode
        if (this.state.mode === 'observation' &&
            this.state.totalDecisions >= this.state.activationThreshold) {
            this.state.mode = 'active';
        }

        this.state.updatedAt = new Date().toISOString();

        return {
            selectedArmId: bestArmId,
            sampledValues,
            mode: this.state.mode,
            timestamp: new Date().toISOString(),
        };
    }

    /**
     * Update an arm with a reward signal.
     * Reward should be between 0 and 1.
     */
    recordReward(armId: string, reward: number): void {
        const arm = this.state.arms.find(a => a.id === armId);
        if (!arm) return;

        arm.alpha += reward;
        arm.beta += (1 - reward);
        arm.totalReward += reward;

        this.state.updatedAt = new Date().toISOString();
    }

    /**
     * Get current statistics for all arms.
     */
    getStats(): Array<{
        id: string;
        pulls: number;
        avgReward: number;
        expectedValue: number;
    }> {
        return this.state.arms.map(arm => ({
            id: arm.id,
            pulls: arm.totalPulls,
            avgReward: arm.totalPulls > 0 ? arm.totalReward / arm.totalPulls : 0,
            expectedValue: arm.alpha / (arm.alpha + arm.beta),
        }));
    }

    /**
     * Check if MAB is in active mode (has enough data to make decisions).
     */
    isActive(): boolean {
        return this.state.mode === 'active';
    }

    /**
     * Get the current mode and total decisions.
     */
    getStatus(): { mode: string; totalDecisions: number; activationThreshold: number } {
        return {
            mode: this.state.mode,
            totalDecisions: this.state.totalDecisions,
            activationThreshold: this.state.activationThreshold,
        };
    }
}
