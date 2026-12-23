import type { TextObject } from '@burnmark-io/designer-core';
import type { useDesignerStore } from '@/stores/designer';
import { DEFAULT_FONT_FAMILY } from '@/lib/fonts';

type DesignerStore = ReturnType<typeof useDesignerStore>;

export function loadFirstVisitDocument(designer: DesignerStore): void {
  designer.setCanvas({
    // 56 × 30 mm at 300 dpi, including when USB is unavailable.
    widthDots: 661,
    heightDots: 354,
    dpi: 300,
    orientation: 'vertical',
  });

  designer.addObject<TextObject>({
    type: 'text',
    x: 60,
    y: 80,
    width: 480,
    height: 110,
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,
    color: '#1c1917',
    content: 'Hello',
    fontFamily: DEFAULT_FONT_FAMILY,
    fontSize: 88,
    fontWeight: 'bold',
    fontStyle: 'normal',
    textAlign: 'left',
    verticalAlign: 'top',
    letterSpacing: 0,
    lineHeight: 1.1,
    invert: false,
    wrap: true,
    autoHeight: false,
    name: 'Greeting',
  });

  designer.clearHistory();
  designer.deselect();
}
