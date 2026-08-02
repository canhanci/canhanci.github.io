(()=>{
  const vertex=`#version 300 es
    in vec2 p; out vec2 uv;
    void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  const fragment=`#version 300 es
    precision highp float;
    uniform sampler2D map;uniform float turn;uniform vec3 lightDir;
    in vec2 uv;out vec4 color;
    const float PI=3.14159265359;
    void main(){
      vec2 q=uv*2.-1.;q.y=-q.y;
      float r2=dot(q,q);if(r2>1.){discard;}
      vec3 n=normalize(vec3(q,sqrt(1.-r2)));
      float c=cos(turn),s=sin(turn);
      vec3 rn=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);
      float u=atan(rn.x,rn.z)/(2.*PI)+.5;
      float v=asin(clamp(rn.y,-1.,1.))/PI+.5;
      vec3 albedo=texture(map,vec2(u,v)).rgb;
      float diffuse=max(dot(n,normalize(lightDir)),0.);
      float edge=pow(max(n.z,0.),.34);
      float illumination=.055+diffuse*.98;
      vec3 lit=albedo*illumination*edge;
      float rim=pow(1.-max(n.z,0.),5.)*max(dot(normalize(lightDir),vec3(-n.x,-n.y,n.z)),0.);
      lit+=vec3(.18,.28,.42)*rim*.25;
      color=vec4(lit,smoothstep(1.,.985,r2));
    }`;

  function shader(gl,type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);return s}
  function build(canvas){
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl)return;
    const program=gl.createProgram();gl.attachShader(program,shader(gl,gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl,gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const turn=gl.getUniformLocation(program,'turn');gl.uniform3f(gl.getUniformLocation(program,'lightDir'),-.55,.45,.8);
    const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    const image=new Image();image.src=canvas.dataset.planet==='mars'?'assets/mars-map-v2.jpg':'assets/blue-map-v2.jpg';
    let ready=false;image.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);gl.generateMipmap(gl.TEXTURE_2D);ready=true};
    const speed=canvas.dataset.planet==='mars'?.000018:-.000014;
    function frame(time){
      const dpr=Math.min(devicePixelRatio||1,2),size=Math.max(2,Math.round(canvas.clientWidth*dpr));if(canvas.width!==size||canvas.height!==size){canvas.width=size;canvas.height=size;gl.viewport(0,0,size,size)}
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(ready){gl.uniform1f(turn,time*speed);gl.drawArrays(gl.TRIANGLES,0,6)}requestAnimationFrame(frame)
    }requestAnimationFrame(frame);
  }
  document.querySelectorAll('canvas[data-planet]').forEach(build);
})();
