// The picture on the About the Authority page. A placeholder until it is drawn.
import { sheet, T } from './infokit.mjs';

export function authority(){
  return { svg: sheet(900, 560) + T(450, 290, 'authority', { size: 34, anchor: 'middle' }), vb: [0, 0, 900, 560], flat: true };
}
