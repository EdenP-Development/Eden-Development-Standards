// Optional logical canvas coordinates. CSS dimensions exclude borders/padding.
// Fit preserves aspect ratio; bars are outside the logical play area.
const positive = v => Number.isFinite(v) && v > 0;
export function fitViewport({width,height,logicalWidth,logicalHeight,dpr=1,maxDpr=2,maxPixels=16777216}) {
  if (![width,height,logicalWidth,logicalHeight,dpr,maxDpr,maxPixels].every(positive) || !Number.isSafeInteger(maxPixels)) throw new TypeError('Invalid viewport dimensions');
  const scale=Math.min(width/logicalWidth,height/logicalHeight);
  const density=Math.min(dpr,maxDpr,Math.sqrt(maxPixels/width/height));
  const pixelWidth=Math.max(1,Math.floor(width*density));
  const pixelHeight=Math.max(1,Math.floor(height*density));
  if (!positive(scale) || !positive(density) || !Number.isSafeInteger(pixelWidth) || !Number.isSafeInteger(pixelHeight) || pixelWidth*pixelHeight>maxPixels) throw new RangeError('Viewport exceeds budget');
  return {width,height,logicalWidth,logicalHeight,scale,x:(width-logicalWidth*scale)/2,y:(height-logicalHeight*scale)/2,pixelWidth,pixelHeight};
}
export function pointerToLogical(view,rect,clientX,clientY) {
  if (!positive(rect.width)||!positive(rect.height)||![rect.left,rect.top,clientX,clientY].every(Number.isFinite)) return null;
  const x=((clientX-rect.left)*view.width/rect.width-view.x)/view.scale;
  const y=((clientY-rect.top)*view.height/rect.height-view.y)/view.scale;
  if (!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>=view.logicalWidth||y>=view.logicalHeight) return null;
  return {x,y};
}
export function applyViewport(canvas,context,view) {
  if(canvas.width!==view.pixelWidth) canvas.width=view.pixelWidth;
  if(canvas.height!==view.pixelHeight) canvas.height=view.pixelHeight;
  const sx=view.pixelWidth/view.width, sy=view.pixelHeight/view.height;
  context.setTransform(sx*view.scale,0,0,sy*view.scale,view.x*sx,view.y*sy);
}
