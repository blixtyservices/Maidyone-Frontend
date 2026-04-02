import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {Colors} from '../../constants/colors';
import {
  wp,
  hp,
  fp,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash2'>;
};

const ARC_RADIUS = SCREEN_WIDTH * 0.96;
const ARC_CX = SCREEN_WIDTH * 0.74;
const ARC_CY = -SCREEN_WIDTH * 0.32;

const Splash2Screen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Teal arc background */}
      <View style={styles.arcContainer}>
        <Svg width={SCREEN_WIDTH} height={hp(42)}>
          <Circle
            cx={ARC_CX}
            cy={ARC_CY}
            r={ARC_RADIUS}
            fill={Colors.primary}
          />
        </Svg>
      </View>

      {/* Image overlapping teal and white area */}
      <View style={styles.imageContainer}>
        <Image
          source={Images.splash2}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Bottom content section */}
      <View style={styles.bottomSection}>
        <Text style={styles.title}>
          Professional <Text style={styles.titleHighlight}>Home Cleaning</Text>
          {'\n'}At Your Doorstep
        </Text>
        <Text style={styles.subtitle}>
          Book trusted maids for cleaning, laundry,{'\n'}and home care in
          seconds.
        </Text>

        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Splash3')}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  arcContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: hp(11),
    zIndex: 1,
  },
  image: {
    width: SCREEN_WIDTH,
    height: hp(68),
  },
  bottomSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: wp(8),
    paddingBottom: hp(4),
  },
  title: {
    fontSize: fp(20),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    textAlign: 'center',
    lineHeight: fp(28),
  },
  titleHighlight: {
    color: Colors.primary,
    fontFamily: Fonts.Bold,
  },
  subtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: hp(0.8),
    lineHeight: fp(18),
  },
  dots: {
    flexDirection: 'row',
    marginTop: hp(2.5),
    gap: wp(2),
  },
  dot: {
    width: wp(2.5),
    height: wp(2.5),
    borderRadius: wp(1.25),
    backgroundColor: Colors.border,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: wp(6),
  },
  button: {
    backgroundColor: Colors.primary,
    width: wp(85),
    paddingVertical: hp(2),
    borderRadius: wp(8),
    alignItems: 'center',
    marginTop: hp(3),
  },
  buttonText: {
    color: Colors.white,
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
  },
});

export default Splash2Screen;
