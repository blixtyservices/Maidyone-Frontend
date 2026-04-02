import {Dimensions, PixelRatio} from 'react-native';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const BASE_WIDTH = 375;

export {SCREEN_WIDTH, SCREEN_HEIGHT};

export const wp = (percent: number) =>
  PixelRatio.roundToNearestPixel((SCREEN_WIDTH * percent) / 100);

export const hp = (percent: number) =>
  PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * percent) / 100);

export const fp = (size: number) => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};
