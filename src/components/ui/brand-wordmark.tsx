import { AppText } from './app-text';

type BrandWordmarkProps = {
  size?: number;
  color?: string;
  className?: string;
};

/** Wordmark teks orisinal bergaya huruf kecil tebal; bukan aset resmi DANA. */
export function BrandWordmark({ size = 28, color = '#FFFFFF', className }: BrandWordmarkProps) {
  return (
    <AppText
      weight="extrabold"
      className={className}
      style={{ fontSize: size, lineHeight: size * 1.2, color, letterSpacing: -size * 0.045 }}>
      dana
    </AppText>
  );
}
