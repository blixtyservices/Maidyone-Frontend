import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

import {Fonts} from '../../../../constants/fonts';
type HeaderProps = {
  onProfilePress: () => void;
  onMenuPress: () => void;
  onNotificationPress: () => void;
};

const Header = ({onProfilePress, onMenuPress, onNotificationPress}: HeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.menuBtn} onPress={onMenuPress}>
          <Image
            source={Images.menu}
            style={styles.menuIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.avatarContainer}
          onPress={onProfilePress}>
          <Image
            source={Images.user}
            style={styles.avatar}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerName}>Raj Thakur</Text>
          <Text style={styles.headerSubtext}>Hii, Welcome Back!</Text>
        </View>
        <TouchableOpacity style={styles.notificationBtn} onPress={onNotificationPress}>
          <Image
            source={Images.notification}
            style={styles.notifIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Location */}
      <View style={styles.locationRow}>
        <View style={styles.locationIconContainer}>
          <Image
            source={Images.address}
            style={styles.locationIconImg}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.locationText}>
          Your Loc. : 4102 Pretty View Lane
        </Text>
        <Image
          source={Images.dropdown}
          style={styles.locationDropdownImg}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.white,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingBottom: hp(2),
    paddingHorizontal: wp(4),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(5.5),
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: wp(3),
  },
  headerName: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  headerSubtext: {
    fontSize: fp(12),
    color: Colors.textSecondary,
  },
  notificationBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(5),
    backgroundColor: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: wp(2),
  },
  notifIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.white,
  },
  menuBtn: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(5),
    backgroundColor: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  menuIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.white,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5E7EB',
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    marginTop: hp(1.2),
  },
  locationIconContainer: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(2),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  locationIconImg: {
    width: wp(4),
    height: wp(4),
    tintColor: Colors.white,
  },
  locationText: {
    flex: 1,
    fontSize: fp(12),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
  },
  locationDropdownImg: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.textDark,
  },
});

export default Header;
