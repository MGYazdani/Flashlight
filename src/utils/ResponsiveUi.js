import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Base sizes (pick a common design size, e.g., iPhone 11 = 375x812)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

// Scale based on width
const scale = (size) => (SCREEN_WIDTH / BASE_WIDTH) * size;

// Scale based on height
const verticalScale = (size) => (SCREEN_HEIGHT / BASE_HEIGHT) * size;

// Scale with moderation (better for fonts)
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;

// Normalize font sizes across devices
const fontSize = (size) => {
  const newSize = scale(size);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export { scale, verticalScale, moderateScale, fontSize, SCREEN_WIDTH, SCREEN_HEIGHT };
