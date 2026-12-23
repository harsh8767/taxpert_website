import ResponsivePicture from './ResponsivePicture';
import { BRAND_ASSETS } from '../data/siteData';

const BrandMark = ({ size = 36 }) => (
  <span
    className="inline-flex shrink-0 rounded-full overflow-hidden ring-1 ring-[#e6ad78]/70 bg-[#0a1b2e]"
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <ResponsivePicture
      asset={BRAND_ASSETS.badge}
      alt=""
      sizes={`${size}px`}
      loading="eager"
      pictureClassName="block w-full h-full"
      className="w-full h-full object-cover"
    />
  </span>
);

export default BrandMark;
