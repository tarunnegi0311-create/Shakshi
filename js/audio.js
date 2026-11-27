// Romantic Audio Synthesizer & Sound Effects System using Web Audio API
class RomanticAudio {
    constructor() {
        this.ctx = null;
        this.isPlaying = false;
        this.interval = null;
        this.currentNoteIndex = 0;
        this.isMuted = false;

        // Romantic Chord Progression (Frequencies in Hz for soft music box / piano feel)
        // Progression: Cmaj7 -> Am9 -> Fmaj7 -> Gsus4 -> C
        this.progression = [
            // Cmaj7: C4, E4, G4, B4, C5, E5
            [261.63, 329.63, 392.00, 493.88, 523.25, 659.25],
            // Am9: A3, C4, E4, G4, B4, C5
            [220.00, 261.63, 329.63, 392.00, 493.88, 523.25],
            // Fmaj7: F3, A3, C4, E4, G4, A4
            [174.61, 220.00, 261.63, 329.63, 392.00, 440.00],
            // G6 / Gsus4: G3, B3, D4, G4, A4, B4
            [196.00, 246.94, 293.66, 392.00, 440.00, 493.88]
        ];

        this.chordIndex = 0;
        this.arpeggioIndex = 0;
    }

    initContext() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // Play a single soft chime tone
    playTone(freq, duration = 1.2, type = 'sine', volume = 0.15) {
        if (this.isMuted) return;
        this.initContext();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Soft attack, gentle exponential decay
        gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    // Toggle ambient romantic melody
    toggleMelody() {
        this.initContext();
        if (this.isPlaying) {
            this.stopMelody();
            return false;
        } else {
            this.startMelody();
            return true;
        }
    }

    startMelody() {
        this.isPlaying = true;
        this.chordIndex = 0;
        this.arpeggioIndex = 0;

        // Sequence delicate music box notes every 350ms
        this.interval = setInterval(() => {
            const currentChord = this.progression[this.chordIndex];
            const note = currentChord[this.arpeggioIndex];

            // Primary bell tone + subtle harmonizing octave
            this.playTone(note, 1.4, 'sine', 0.08);
            if (this.arpeggioIndex === 0) {
                // Root bass tone
                this.playTone(note / 2, 2.0, 'triangle', 0.06);
            }

            this.arpeggioIndex++;
            if (this.arpeggioIndex >= currentChord.length) {
                this.arpeggioIndex = 0;
                this.chordIndex = (this.chordIndex + 1) % this.progression.length;
            }
        }, 360);
    }

    stopMelody() {
        this.isPlaying = false;
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    // UI Sound: Soft Cute Pop when clicking options
    playPop() {
        this.initContext();
        this.playTone(523.25, 0.12, 'sine', 0.1); // C5
        setTimeout(() => this.playTone(659.25, 0.15, 'sine', 0.08), 40); // E5
    }

    // UI Sound: Dreamy chime when moving to next question
    playChime() {
        this.initContext();
        const notes = [392.00, 523.25, 659.25, 783.99]; // G4, C5, E5, G5
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 0.6, 'sine', 0.09);
            }, idx * 70);
        });
    }

    // UI Sound: Grand romantic celebration flourish
    playCelebration() {
        this.initContext();
        const celebrationNotes = [
            523.25, 659.25, 783.99, 1046.50, // C5, E5, G5, C6
            987.77, 1046.50, 1318.51         // B5, C6, E6
        ];
        celebrationNotes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 1.2, 'triangle', 0.12);
            }, idx * 100);
        });
    }
}
