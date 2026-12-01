// The picture on the Park rules page. A placeholder until it is drawn.
import { sheet, T } from './infokit.mjs';

export function rules(){
  return { svg: sheet(900, 560) + T(450, 290, 'rules', { size: 34, anchor: 'middle' }), vb: [0, 0, 900, 560], flat: true };
}
