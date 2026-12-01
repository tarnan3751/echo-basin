// The picture on the History page. A placeholder until it is drawn.
import { sheet, T } from './infokit.mjs';

export function history(){
  return { svg: sheet(900, 560) + T(450, 290, 'history', { size: 34, anchor: 'middle' }), vb: [0, 0, 900, 560], flat: true };
}
