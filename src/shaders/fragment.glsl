varying vec2 vUv;
varying float vCustomNoise;

void main() {

    vec4 c1 = vec4(0.79, 0.32, 0.95, 1.0);
    vec4 c2 = vec4(0.93, 0.84, 0.98, 1.0);

    float ss = smoothstep(-0.17, 0.17, vCustomNoise);
    vec4 color = mix(c1,c2,ss);
    
	gl_FragColor = color;
}