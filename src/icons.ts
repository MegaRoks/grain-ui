/**
 * Иконки Grain UI — весь набор lucide-react одним входом: `import { Play } from 'grain-ui/icons'`.
 * Версию lucide задаёт кит, приложению ставить его отдельно не нужно. В бандл попадают
 * только импортированные иконки: lucide в сборку кита не входит (external), а реэкспорт
 * не мешает tree-shaking бандлера приложения.
 */
export * from 'lucide-react';
