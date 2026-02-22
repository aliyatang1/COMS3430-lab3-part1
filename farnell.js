// {RHPF.ar(LPF.ar(BrownNoise.ar(), 400), LPF.ar(BrownNoise.ar(), 14) * 400 + 500, 0.03, 0.1)}.play
// RHPF.ar(in: 0.0, freq: 440.0, rq: 1.0, mul: 1.0, add: 0.0)
// in: The input signal.
// freq: Cutoff frequency in Hertz.
// rq: The reciprocal of Q (bandwidth / cutoffFreq).
// mul: Output will be multiplied by this value.


// 1. brown noise goes through low pass filter at 400 freq this is input signal for 
// resonant high pass filter
// 2. brown noise goes through low pass filter at 14 freq, then is multiplied by 400
// so gain 400, then add 500 frequency so another oscilator at 500 is added to same node
// then this is cutoff frequency for resonant high pass filter    
// 3. 0.03 is the reciprocal of Q or the bandwidth 
// 4. 0.1 everything is multiplied by 0.1 so output/everything gained by 0.1


const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// brown noise
var bufferSize = 10 * audioCtx.sampleRate,
noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate),
output = noiseBuffer.getChannelData(0);

var lastOut = 0;
for (var i = 0; i < bufferSize; i++) {
    var brown = Math.random() * 2 - 1;
  
    output[i] = (lastOut + (0.02 * brown)) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5;
}

brownNoise = audioCtx.createBufferSource();
brownNoise.buffer = noiseBuffer;
brownNoise.loop = true;

// 1st LPF
var filter1 = audioCtx.createBiquadFilter();
filter1.type = "lowpass";
filter1.frequency.value = 400;

brownNoise.connect(filter);
filter1.connect(audioCtx.destination);

// 2nd LPF
var filter2 = audioCtx.createBiquadFilter();
filter2.type = "lowpass";
filter2.frequency.value = 14;

var multi = audioCtx.createGain();
multi.gain.value = 400;

var move = audioCtx.createConstantSource();
move.offset.value = 500;

brownNoise.connect(filter2);
filter2.connect(multi);


