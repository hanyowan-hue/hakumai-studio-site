// Classic script: run before modules in both documents; never replace native methods.
(function(){
  'use strict';
  const define=(object,name,value)=>{if(object&&!(name in object))Object.defineProperty(object,name,{value,writable:true,configurable:true});};
  const integer=value=>{const number=+value;return Number.isNaN(number)||number===0?0:Math.trunc(number);};
  const object=value=>{if(value==null)throw new TypeError('Cannot convert null or undefined');return Object(value);};
  function at(index){
    const target=object(this),length=Math.min(Math.max(integer(target.length),0),Number.MAX_SAFE_INTEGER);
    const relative=integer(index),offset=relative<0?length+relative:relative;
    return offset<0||offset>=length?undefined:target[offset];
  }
  define(Array.prototype,'at',at);
  define(String.prototype,'at',function at(index){
    object(this);const text=`${this}`,relative=integer(index),offset=relative<0?text.length+relative:relative;
    return offset<0||offset>=text.length?undefined:text.charAt(offset);
  });
  const typed=Object.getPrototypeOf(Uint8Array.prototype),typedLength=Object.getOwnPropertyDescriptor(typed,'length').get;
  define(typed,'at',function at(index){
    // The native iterator validates the receiver (including detached buffers).
    typed.values.call(this);const length=typedLength.call(this),relative=integer(index),offset=relative<0?length+relative:relative;
    return offset<0||offset>=length?undefined:this[offset];
  });
  define(Object,'hasOwn',function hasOwn(target,key){return Object.prototype.hasOwnProperty.call(object(target),key);});
  define(globalThis.crypto,'randomUUID',function randomUUID(){
    const bytes=new Uint8Array(16);globalThis.crypto.getRandomValues(bytes);
    bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
    const hex=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0'));
    return hex.slice(0,4).join('')+'-'+hex.slice(4,6).join('')+'-'+hex.slice(6,8).join('')+'-'+hex.slice(8,10).join('')+'-'+hex.slice(10).join('');
  });
  // Canvas roundRect arrived after iOS 15; ellipse is available on iOS 15.0.
  define(globalThis.CanvasRenderingContext2D?.prototype,'roundRect',function roundRect(x,y,width,height,radii=0){
    x=+x;y=+y;width=+width;height=+height;
    if(![x,y,width,height].every(Number.isFinite))return;
    const list=typeof radii==='object'&&radii!==null&&Symbol.iterator in radii?Array.from(radii):[radii];
    if(list.length<1||list.length>4)throw new RangeError('Expected one to four radii');
    const corners=list.map(radius=>{
      const point=typeof radius==='object'&&radius!==null?{x:+(radius.x??0),y:+(radius.y??0)}:{x:+radius,y:+radius};
      if(point.x<0||point.y<0)throw new RangeError('Negative radius');return point;
    });
    if(corners.some(point=>!Number.isFinite(point.x)||!Number.isFinite(point.y)))return;
    let [a,b=a,c=a,d=b]=corners;
    if(width<0){x+=width;width=-width;[a,b,c,d]=[b,a,d,c];}
    if(height<0){y+=height;height=-height;[a,b,c,d]=[d,c,b,a];}
    const factor=Math.min(1,width/(a.x+b.x)||0,height/(b.y+c.y)||0,width/(c.x+d.x)||0,height/(d.y+a.y)||0);
    [a,b,c,d]=[a,b,c,d].map(point=>({x:point.x*factor,y:point.y*factor}));
    this.moveTo(x+a.x,y);this.lineTo(x+width-b.x,y);
    this.ellipse(x+width-b.x,y+b.y,b.x,b.y,0,-Math.PI/2,0);
    this.lineTo(x+width,y+height-c.y);this.ellipse(x+width-c.x,y+height-c.y,c.x,c.y,0,0,Math.PI/2);
    this.lineTo(x+d.x,y+height);this.ellipse(x+d.x,y+height-d.y,d.x,d.y,0,Math.PI/2,Math.PI);
    this.lineTo(x,y+a.y);this.ellipse(x+a.x,y+a.y,a.x,a.y,0,Math.PI,Math.PI*1.5);
    this.closePath();this.moveTo(x,y);
  });
})();
