// ProfileMenu.tsx

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import Images from '../../../assets/images';
import type {RootStackParamList} from '../../../navigation/AppNavigator';

import {Fonts} from '../../../constants/fonts';
type MenuItem = {
  icon: string;
  title: string;
  subtitle: string;
  route: keyof RootStackParamList | '';
};

const menuItems: MenuItem[] = [
  {
    icon: '',
    title: 'Order history',
    subtitle: 'view your previous order',
    route: 'OrderHistory', // ✅ FIXED
  },
  {
    icon: 'profile',
    title: 'My Profile',
    subtitle: 'View or change your profile details',
    route: 'MyProfile',
  },
  {
    icon: 'wallet1',
    title: 'Easy Deal Wallet',
    subtitle: 'Refer friends and earn rewards',
    route: 'EasyDealWallet',
  },
  {
    icon: 'address',
    title: 'Manage Address',
    subtitle: 'Share, Edit & Add New Address',
    route: 'ManageAddress',
  },
  {
    icon: 'help',
    title: 'Help & Support & Privacy policy',
    subtitle: 'FAQs and links',
    route: 'HelpSupport',
  },
];

const getIcon = (key: string) => {
  switch (key) {
    case 'profile':
      return Images.profile;
    case 'wallet1':
      return Images.wallet1;
    case 'address':
      return Images.address;
    case 'help':
      return Images.help;
    default:
      return null;
  }
};

type Props = {
  onMenuPress: (route: keyof RootStackParamList) => void;
};

const ProfileMenu = ({onMenuPress}: Props) => {
  return (
    <>
      {menuItems.map((item, index) => {
        const iconSource = getIcon(item.icon);

        return (
          <TouchableOpacity
            key={index}
            style={[styles.menuCard, index === 0 && styles.menuCardFirst]}
            onPress={() => {
              if (item.route) {
                onMenuPress(item.route);
              }
            }}>
            {iconSource ? (
              <View style={styles.menuIconContainer}>
                <Image
                  source={iconSource}
                  style={styles.menuIcon}
                  resizeMode="contain"
                />
              </View>
            ) : null}

            <View style={styles.menuTextContainer}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>

            <Text style={styles.menuArrow}>{'›'}</Text>
          </TouchableOpacity>
        );
      })}
    </>
  );
};

export default ProfileMenu;

const styles = StyleSheet.create({
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    marginBottom: hp(1.5),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  menuCardFirst: {
    marginBottom: hp(3),
  },
  menuIconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  menuIcon: {
    width: wp(6),
    height: wp(6),
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  menuSubtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
  menuArrow: {
    fontSize: fp(22),
    color: Colors.textSecondary,
    fontFamily: Fonts.Regular,
  },
});
