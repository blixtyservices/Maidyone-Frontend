import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';
import LinearGradient from 'react-native-linear-gradient';

import {Fonts} from '../../../../constants/fonts';
const bannerSlides = [
  {
    title: 'Professional home\nmaid & Services',
    pill1: 'Verified maids',
    pill2: 'Instant Booking',
    time: '30 - 45 min |',
    rating: '⭐ 4.8 Rated',
    btnText: 'Get Now',
    icon: 'splash2',
  },
  {
    title: 'Deep cleaning\nfor your home',
    pill1: 'Trusted pros',
    pill2: 'Same day service',
    time: '45 - 60 min |',
    rating: '⭐ 4.9 Rated',
    btnText: 'Book Now',
    icon: 'bucket',
  },
  {
    title: 'Kitchen & Bath\nspecial offers',
    pill1: 'Affordable rates',
    pill2: 'Expert cleaners',
    time: '20 - 35 min |',
    rating: '⭐ 4.7 Rated',
    btnText: 'Try Now',
    icon: 'brush',
  },
];

const getBannerImage = (key: string) => {
  switch (key) {
    case 'bucket':
      return Images.bucket;
    case 'brush':
      return Images.brush;
    default:
      return Images.splash2;
  }
};

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const BANNER_WIDTH = SCREEN_WIDTH - wp(8);

const Banner = () => {
  const [bannerIndex, setBannerIndex] = useState(0);
  const bannerRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (bannerIndex + 1) % bannerSlides.length;
      bannerRef.current?.scrollToIndex({index: nextIndex, animated: true});
      setBannerIndex(nextIndex);
    }, 3000);
    return () => clearInterval(interval);
  }, [bannerIndex]);

  const onBannerScroll = useCallback((e: any) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / BANNER_WIDTH);
    if (index >= 0 && index < bannerSlides.length) {
      setBannerIndex(index);
    }
  }, []);

  const renderBannerItem = useCallback(
    ({item}: {item: (typeof bannerSlides)[0]}) => (
      <LinearGradient
        colors={['#0EA5A4', '#FFFFFF']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={[styles.bannerSlide, {width: BANNER_WIDTH}]}>
        <View style={styles.bannerLeft}>
          <View style={styles.bannerTitleRow}>
            <Image
              source={Images.bucket}
              style={styles.bannerBucketIcon}
              resizeMode="contain"
            />
            <Text style={styles.bannerTitle}>{item.title}</Text>
          </View>
          <View style={styles.pillsRow}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{item.pill1}</Text>
            </View>
            <View style={styles.pillDot} />
            <View style={styles.pill}>
              <Text style={styles.pillText}>{item.pill2}</Text>
            </View>
          </View>
          <View style={styles.bannerInfoBox}>
            <Image
              source={Images.clock}
              style={styles.clockIcon}
              resizeMode="contain"
            />
            <Text style={styles.bannerInfo}>{item.time}</Text>
            <Text style={styles.bannerInfo}>{item.rating}</Text>
          </View>
          <TouchableOpacity style={styles.getNowBtn}>
            <Text style={styles.getNowText}>{item.btnText}</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={getBannerImage(item.icon)}
          style={styles.bannerImage}
          resizeMode="contain"
        />
      </LinearGradient>
    ),
    [],
  );

  return (
    <View style={styles.bannerContainer}>
      <FlatList
        ref={bannerRef}
        data={bannerSlides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => `banner-${i}`}
        renderItem={renderBannerItem}
        onMomentumScrollEnd={onBannerScroll}
        getItemLayout={(_, index) => ({
          length: BANNER_WIDTH,
          offset: BANNER_WIDTH * index,
          index,
        })}
        decelerationRate="fast"
        snapToInterval={BANNER_WIDTH}
        snapToAlignment="start"
      />
      <View style={styles.bannerDots}>
        {bannerSlides.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === bannerIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerContainer: {
    marginBottom: hp(2),
    borderRadius: wp(4),
    overflow: 'hidden',
    position: 'relative',
    minHeight: hp(17),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bannerSlide: {
    borderRadius: wp(4),
    flexDirection: 'row',
    padding: wp(4),
    paddingBottom: wp(5),
    overflow: 'hidden',
    position: 'relative',
    minHeight: hp(17),
  },
  bannerLeft: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 1,
  },
  bannerTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(0.5),
  },
  bannerBucketIcon: {
    width: wp(18),
    height: wp(18),
    marginRight: wp(0),
    marginTop: -hp(1),
  },
  bannerTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.white,
    lineHeight: fp(30),
    flex: 1,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: wp(1),
    marginBottom: hp(0.8),
  },
  pill: {
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
  },
  pillDot: {
    width: wp(1),
    height: wp(1),
    borderRadius: wp(0.5),
    backgroundColor: Colors.white,
  },
  pillText: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  bannerInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    marginBottom: hp(1),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: wp(1),
    paddingHorizontal: wp(5),
    paddingVertical: hp(0.5),
    alignSelf: 'flex-start',
  },
  clockIcon: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.white,
  },
  bannerInfo: {
    fontSize: fp(9),
    color: Colors.white,
  },
  getNowBtn: {
    backgroundColor: '#0EA5A4',
    borderRadius: wp(2),
    borderWidth: 1.5,
    borderColor: Colors.white,
    paddingVertical: hp(0.8),
    paddingHorizontal: wp(8),
    alignSelf: 'flex-start',
  },
  getNowText: {
    fontSize: fp(11),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  bannerImage: {
    width: wp(40),
    height: hp(26),
    position: 'absolute',
    right: 0,
    bottom: wp(0.2),
    top: hp(0.2),
  },
  bannerDots: {
    position: 'absolute',
    bottom: wp(2),
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(1.5),
  },
  dot: {
    width: wp(2),
    height: wp(2),
    borderRadius: wp(1),
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    backgroundColor: Colors.white,
    width: wp(4),
    borderRadius: wp(1),
  },
});

export default Banner;
