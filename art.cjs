const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
let canvas=createCanvas(2880,1800),c=canvas.getContext('2d')
c.scale(2,2);c.lineJoin=c.lineCap='round'
