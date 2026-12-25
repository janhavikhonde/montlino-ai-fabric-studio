// A procedural, UV-textured garment mannequin. Geometry is illustrative, not a scan.
function makeStudio3D(canvas){
 const gl=canvas.getContext('webgl',{antialias:true,preserveDrawingBuffer:true,alpha:false});if(!gl)return makeSoftwareStudio3D(canvas);
 const vs='attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform float a;uniform float aspect;varying vec3 N;varying vec2 U;void main(){float c=cos(a),s=sin(a);vec3 q=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);N=vec3(c*n.x+s*n.z,n.y,-s*n.x+c*n.z);U=uv;gl_Position=vec4(q.x/(1.15*aspect),(q.y-1.0)/1.15,-q.z/3.0,1.0);}';
 const fs='precision mediump float;varying vec3 N;varying vec2 U;uniform sampler2D tex;uniform vec3 color;uniform int textured;void main(){vec3 base=textured==1?texture2D(tex,U).rgb:color;vec3 normal=normalize(N);float lit=.59+.40*max(0.,dot(normal,normalize(vec3(-.5,.8,1.))));float rim=.11*max(0.,dot(normal,normalize(vec3(.8,.4,-.7))));gl_FragColor=vec4(base*(lit+rim),1.);}';
 function shader(t,src){let x=gl.createShader(t);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
 let prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
 let pos=gl.getAttribLocation(prog,'p'),norm=gl.getAttribLocation(prog,'n'),uv=gl.getAttribLocation(prog,'uv');let angleUniform=gl.getUniformLocation(prog,'a'),aspect=gl.getUniformLocation(prog,'aspect'),color=gl.getUniformLocation(prog,'color'),textured=gl.getUniformLocation(prog,'textured');
 let items=[],angle=0,texs={};let palette={skin:[.74,.51,.37],hair:[.13,.085,.06],shirt:[.94,.93,.89],shoe:[.10,.095,.085],button:[.10,.10,.10],eye:[.12,.09,.07]};
 function obj(vertices,material){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);items.push({b,count:vertices.length/8,material})}
 buildMannequin(obj);
 function putTexture(name,source){let t=texs[name]||(texs[name]=gl.createTexture());let c=document.createElement('canvas');c.width=c.height=512;c.getContext('2d').drawImage(source,0,0,512,512);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.generateMipmap(gl.TEXTURE_2D)}
 function draw(){gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.937,.918,.878,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(prog);gl.uniform1f(angleUniform,angle);gl.uniform1f(aspect,canvas.width/canvas.height);for(let item of items){let tex=texs[item.material];gl.uniform1i(textured,tex?1:0);gl.uniform3fv(color,palette[item.material]||[.46,.46,.46]);if(tex)gl.bindTexture(gl.TEXTURE_2D,tex);gl.bindBuffer(gl.ARRAY_BUFFER,item.b);gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(norm);gl.vertexAttribPointer(norm,3,gl.FLOAT,false,32,12);gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,32,24);gl.drawArrays(gl.TRIANGLES,0,item.count)}}
 return {setFabrics(j,t){putTexture('jacket',j);putTexture('trouser',t);draw()},setAngle(deg){angle=deg*Math.PI/180;draw()},draw}
}

function buildMannequin(obj){
 // Cross section rings: [y, center x, center z, half-width, half-depth].
 function loft(rings,mat,steps=36,repeat=2){let v=[];function vertex(ring,j,k){let [y,x,z,rx,rz]=rings[ring],t=j/steps*Math.PI*2;let nx=Math.sin(t),nz=Math.cos(t);return [x+rx*nx,y,z+rz*nz,nx,0,nz,j/steps*repeat,(y-rings[0][0])*3.7]};for(let i=0;i<rings.length-1;i++)for(let j=0;j<steps;j++){let a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1);v.push(...a,...b,...c,...a,...c,...d)};obj(v,mat)}
 function ell(cx,cy,cz,rx,ry,rz,mat){let rings=[];for(let i=0;i<=20;i++){let t=-Math.PI/2+i*Math.PI/20;let r=Math.max(.001,Math.cos(t));rings.push([cy+Math.sin(t)*ry,cx,cz,rx*r,rz*r])}loft(rings,mat,32,1)}
 function patch(coords,mat){let v=[];for(let i=1;i<coords.length-1;i++)for(let q of [coords[0],coords[i],coords[i+1]])v.push(...q,0,0,1,q[0]*3.5,q[1]*3.5);obj(v,mat)}
 // Shoes, trouser legs, torso, sleeves and hands.
 for(let side of [-1,1]){
  let x=side*.115;ell(x,.06,.045,.105,.075,.19,'shoe');
  loft([[.105,x,0,.076,.082],[.22,x,0,.082,.09],[.48,x,.004,.092,.10],[.68,side*.105,0,.105,.115],[.91,side*.09,0,.119,.13],[1.07,side*.078,0,.115,.13]],'trouser',40,1.2);
  loft([[.85,side*.31,0,.061,.067],[.94,side*.31,0,.066,.072],[1.13,side*.29,0,.075,.084],[1.33,side*.27,0,.09,.094],[1.53,side*.235,0,.101,.106],[1.57,side*.22,0,.071,.08]],'jacket',32,1.1);
  ell(side*.32,.79,.015,.055,.105,.05,'skin');ell(side*.284,.81,.055,.025,.065,.022,'skin');
 }
 loft([[.95,0,-.006,.237,.154],[1.04,0,0,.221,.159],[1.19,0,-.002,.193,.132],[1.40,0,0,.218,.146],[1.52,0,0,.255,.141],[1.575,0,0,.207,.123],[1.62,0,0,.091,.083]],'jacket',48,2.5);
 // Shirt front and lapels; jacket is continuous volume, decorative front pieces.
 patch([[-.091,1.61,.088],[.091,1.61,.088],[.082,1.48,.143],[0,1.25,.148],[-.082,1.48,.143]],'shirt');
 patch([[-.091,1.61,.101],[-.163,1.505,.146],[-.106,1.46,.16],[-.136,1.427,.161],[0,1.245,.16],[-.057,1.48,.157]],'jacket');
 patch([[.091,1.61,.101],[.163,1.505,.146],[.106,1.46,.16],[.136,1.427,.161],[0,1.245,.16],[.057,1.48,.157]],'jacket');
 for(let y of [1.23,1.09])ell(.008,y,.165,.013,.013,.007,'button');
 for(let s of [-1,1])patch([[s*.08,1.095,.163],[s*.18,1.105,.12],[s*.18,1.065,.12],[s*.08,1.055,.165]],'jacket');
 ell(0,1.64,0,.067,.095,.068,'skin');ell(0,1.805,.003,.108,.166,.10,'skin');
 ell(0,1.925,-.009,.112,.073,.108,'hair');ell(0,1.855,-.052,.108,.116,.055,'hair');
 for(let s of [-1,1]){ell(s*.105,1.79,.006,.018,.037,.025,'skin');ell(s*.039,1.835,.094,.017,.007,.009,'eye')}
 ell(0,1.79,.105,.018,.031,.028,'skin');
 ell(0,1.743,.092,.033,.006,.012,'eye');

}

// Orthographic CPU rasterizer for browsers with no WebGL. The same 3D geometry,
// UV coordinates and two textures are retained; depth buffer resolves hidden surfaces.
function makeSoftwareStudio3D(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)return null;canvas.width=512;canvas.height=768;
 const W=canvas.width,H=canvas.height,items=[],texs={};let angle=0;
 const colors={skin:[189,130,94],hair:[33,22,15],shirt:[239,237,227],shoe:[26,24,22],button:[25,25,25],eye:[31,23,18]};
 buildMannequin((v,material)=>items.push({v:new Float32Array(v),material}));
 const im=ctx.createImageData(W,H),out=im.data,zbuf=new Float32Array(W*H);
 function put(name,src){let c=document.createElement('canvas');c.width=c.height=256;let c2=c.getContext('2d');c2.drawImage(src,0,0,256,256);texs[name]=c2.getImageData(0,0,256,256).data}
 function draw(){
  for(let k=0;k<out.length;k+=4){out[k]=239;out[k+1]=234;out[k+2]=225;out[k+3]=255}zbuf.fill(-Infinity);
  let c=Math.cos(angle),s=Math.sin(angle),scale=H/2.30,ox=W/2,oy=H/2+scale;
  for(let item of items){let v=item.v,t=texs[item.material],col=colors[item.material]||[120,120,120];
   for(let j=0;j<v.length;j+=24){
    let p=[];for(let q=j;q<j+24;q+=8){let nx=c*v[q+3]+s*v[q+5],ny=v[q+4],nz=-s*v[q+3]+c*v[q+5];let light=.59+.40*Math.max(0,-.37*nx+.59*ny+.74*nz)+.11*Math.max(0,.71*nx+.35*ny-.62*nz);p.push([ox+scale*(c*v[q]+s*v[q+2]),oy-scale*v[q+1],-s*v[q]+c*v[q+2],v[q+6],v[q+7],light])}
    let [a,b,d]=p,den=(b[1]-d[1])*(a[0]-d[0])+(d[0]-b[0])*(a[1]-d[1]);if(Math.abs(den)<.01)continue;
    let x0=Math.max(0,Math.floor(Math.min(a[0],b[0],d[0]))),x1=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],d[0]))),y0=Math.max(0,Math.floor(Math.min(a[1],b[1],d[1]))),y1=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],d[1])));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let u=((b[1]-d[1])*(x+.5-d[0])+(d[0]-b[0])*(y+.5-d[1]))/den, v2=((d[1]-a[1])*(x+.5-d[0])+(a[0]-d[0])*(y+.5-d[1]))/den, w=1-u-v2;if(u<0||v2<0||w<0)continue;let z=u*a[2]+v2*b[2]+w*d[2],ix=y*W+x;if(z<=zbuf[ix])continue;zbuf[ix]=z;let shade=u*a[5]+v2*b[5]+w*d[5],k=ix*4;if(t){let tu=u*a[3]+v2*b[3]+w*d[3],tv=u*a[4]+v2*b[4]+w*d[4],tx=((Math.floor(tu*256)%256)+256)%256,ty=((Math.floor(tv*256)%256)+256)%256,ti=(ty*256+tx)*4;out[k]=t[ti]*shade;out[k+1]=t[ti+1]*shade;out[k+2]=t[ti+2]*shade}else{out[k]=col[0]*shade;out[k+1]=col[1]*shade;out[k+2]=col[2]*shade}}
   }
  }ctx.putImageData(im,0,0);
 }
 return {setFabrics(j,t){put('jacket',j);put('trouser',t);draw()},setAngle(deg){angle=deg*Math.PI/180;draw()},draw}
}
