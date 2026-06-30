// Meme Invincible Wobble Extension
// For CoCoa / Block-based editors

class WobbleExtension {
    constructor(runtime) {
        this.runtime = runtime;
    }

    // Define what blocks appear in the editor
    getInfo() {
        return {
            id: 'memeWobble',
            name: 'Meme Wobble',
            color1: '#FF6B6B', // Red-ish color for the category
            blocks: [
                {
                    opcode: 'doInvincibleWobble',
                    blockType: 'command',
                    text: 'do meme invincible wobble [TIMES] times',
                    arguments: {
                        TIMES: {
                            type: 'number',
                            defaultValue: 5
                        }
                    }
                }
            ]
        };
    }

    // The actual logic when the block runs
    doInvincibleWobble(args, util) {
        const times = Math.floor(args.TIMES);
        const sprite = util.target;
        
        // Store original rotation so we can reset later
        if (!sprite.wobbleOriginalDir) {
            sprite.wobbleOriginalDir = sprite.direction;
        }

        let count = 0;
        const maxCount = times * 2; // Left + Right = 1 full wobble
        
        // Use a simple interval to create the shaking effect
        const wobbleInterval = setInterval(() => {
            if (count >= maxCount) {
                clearInterval(wobbleInterval);
                // Reset to original direction when done
                sprite.setDirection(sprite.wobbleOriginalDir);
                delete sprite.wobbleOriginalDir;
                return;
            }

            // Alternate between -15 and +15 degrees
            const offset = (count % 2 === 0) ? -15 : 15;
            sprite.setDirection(sprite.wobbleOriginalDir + offset);
            
            count++;
        }, 50); // Speed of wobble (lower = faster)
    }
}

// Register the extension with the runtime
// Note: Adjust 'runtime' variable name based on your specific platform's API
if (typeof runtime !== 'undefined') {
    runtime.registerExtension(new WobbleExtension(runtime));
} else if (typeof Scratch !== 'undefined') {
    Scratch.extensions.register(new WobbleExtension(Scratch.vm.runtime));
}
