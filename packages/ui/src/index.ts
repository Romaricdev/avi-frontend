/**
 * @avi/ui — Design System MINCOM AVI
 * Export centralisé de tous les éléments du design system
 */

// ============================================
// TOKENS
// ============================================
export { colors, type ColorToken } from './tokens/colors';
export { typography, type TypographyToken } from './tokens/typography';
export { spacing, type SpacingToken } from './tokens/spacing';
export { radius, type RadiusToken } from './tokens/radius';

// ============================================
// THEMES
// ============================================
export { pcaviTheme, type PcaviTheme } from './theme/pcavi';
export { adminAviTheme, type AdminAviTheme } from './theme/admin-avi';
export { aviPublicTheme, type AviPublicTheme } from './theme/avi-public';
export type { AppTheme } from './theme';

// ============================================
// UTILS
// ============================================
export { cn } from './utils/cn';
export {
  transitions,
  fadeVariants,
  slideUpVariants,
  slideDownVariants,
  scaleVariants,
  staggerContainer,
  staggerItem,
  motionProps,
} from './utils/motion';

// ============================================
// PRIMITIVES
// ============================================
// Button
export { Button, buttonVariants, type ButtonProps } from './primitives/button';

// Input
export { Input, type InputProps } from './primitives/input';

// Textarea
export { Textarea, type TextareaProps } from './primitives/textarea';

// Select
export { Select, SelectOption, type SelectProps, type SelectOptionProps } from './primitives/select';

// Checkbox
export { Checkbox, type CheckboxProps } from './primitives/checkbox';

// Badge
export { Badge, badgeVariants, type BadgeProps } from './primitives/badge';

// Card
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
  type CardProps,
} from './primitives/card';

// Table
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  type TableProps,
} from './primitives/table';

// ============================================
// VERSION
// ============================================
export const UI_VERSION = '0.1.0';

