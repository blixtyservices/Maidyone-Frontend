import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import Images from '../../../assets/images';

import {Fonts} from '../../../constants/fonts';
type Props = {
  title?: string;
  onBackPress: () => void;
};

const ProfileHeader = ({title = 'Account & Profile', onBackPress}: Props) => {
  return (
    <View style={styles.header}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.headerContent}>
        <TouchableOpacity style={styles.backBtn} onPress={onBackPress}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={styles.placeholder} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.white,
    paddingTop: StatusBar.currentHeight || 0,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    width: wp(12),
    height: wp(12),
  },
  backIcon: {
    width: wp(10),
    height: wp(10),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: wp(8),
  },
});

export default ProfileHeader;
