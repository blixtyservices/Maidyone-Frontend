import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import ProfileHeader from './components/ProfileHeader';
import Images from '../../assets/images';

import {Fonts} from '../../constants/fonts';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Profile'>;
};

type MenuItem = {
  icon: ImageSourcePropType;
  title: string;
  subtitle: string;
  route: keyof RootStackParamList;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

const menuSections: MenuSection[] = [
  {
    title: 'Account Settings',
    items: [
      {
        icon: Images.profile_profile,
        title: 'Personal Information',
        subtitle: 'Update your name , email and contact number',
        route: 'MyProfile',
      },
      // {
      //   icon: Images.profile_personalinformation,
      //   title: 'Personal Information',
      //   subtitle: 'Manage your personal details',
      //   route: 'PersonalInformation',
      // },
      {
        icon: Images.profile_changepassword,
        title: 'Change Password',
        subtitle: 'Update your password for security',
        route: 'ChangePassword',
      },
      {
        icon: Images.profile_notification,
        title: 'Notification Preferences',
        subtitle: 'Manage Your notification settings',
        route: 'NotificationPreferences',
      },
      {
        icon: Images.profile_savedaddress,
        title: 'Saved Addresses',
        subtitle: 'Manage home, office, and other addresses',
        route: 'ManageAddress',
      },
    ],
  },
  {
    title: 'Booking & Payments',
    items: [
      {
        icon: Images.profile_paymentmethods,
        title: 'Payment Methods',
        subtitle: 'Manage your saved payment methods',
        route: 'PaymentMethods',
      },
      {
        icon: Images.profile_mybookings,
        title: 'My Booking',
        subtitle: 'Track upcoming and completed services',
        route: 'MyBooking',
      },
      {
        icon: Images.profile_offers,
        title: 'Offers & Coupons',
        subtitle: 'Apply promo codes and view discounts',
        route: 'OffersRewards',
      },
      {
        icon: Images.profile_walletrewards,
        title: 'Wallet & Rewards',
        subtitle: 'Check cashback and referral rewards',
        route: 'EasyDealWallet',
      },
    ],
  },
  {
    title: 'Support & Help',
    items: [
      {
        icon: Images.profile_helpcenter,
        title: 'Help Center',
        subtitle: 'Get help and support',
        route: 'HelpCenter',
      },
      {
        icon: Images.profile_terms,
        title: 'Terms & Conditions',
        subtitle: 'Read our terms and policies',
        route: 'TermsScreen',
      },
      {
        icon: Images.profile_logout,
        title: 'Logout',
        subtitle: 'Sign out of your account',
        route: 'Logout',
      },
    ],
  },
];

const ProfileScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <ProfileHeader
        title="Account & Profile"
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.accountCard}>
        <View style={styles.accountRow}>
          <View style={styles.avatarCircle}>
            <Image
              source={Images.profile_profile}
              style={styles.avatar}
              resizeMode="contain"
            />
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.userName}>Rahul Sharma</Text>
            <Text style={styles.userEmail}>rahul.sharma@email.com</Text>
            <View style={styles.badgeRow}>
              <View style={styles.badgePrimary}>
                <Text style={styles.badgePrimaryText}>Trusted Customer</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate('MyProfile' as never)}
            activeOpacity={0.8}>
            <Image
              source={Images.profile_edit}
              style={styles.editIconSmall}
              resizeMode="contain"
            />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <View style={styles.infoIconCircle}>
                <Image
                  source={Images.profile_membership}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Member since</Text>
                <Text style={styles.infoSubtitle}>Jan, 2024</Text>
              </View>
            </View>
            <View style={styles.infoBox}>
              <View style={styles.infoIconCircle}>
                <Image
                  source={Images.profile_orders}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Orders</Text>
                <Text style={styles.infoSubtitle}>24+</Text>
              </View>
            </View>
            <View style={styles.infoBox}>
              <View style={styles.infoIconCircle}>
                <Image
                  source={Images.profile_address}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.infoTitle}>Address</Text>
                <Text style={styles.infoSubtitle}>3 saved</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {menuSections.map(section => (
          <View key={section.title} style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map(item => (
              <TouchableOpacity
                key={item.title}
                style={styles.menuItem}
                onPress={() => navigation.navigate(item.route as never)}>
                <View style={styles.menuIconCircle}>
                  <Image
                    source={item.icon}
                    style={styles.menuIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <Text style={styles.menuArrow}>{'›'}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(5),
    paddingTop: hp(1),
    paddingBottom: hp(2),
  },
  sectionCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    marginBottom: hp(2),
    paddingVertical: hp(1),
    paddingHorizontal: wp(1),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.2),
    paddingHorizontal: wp(4),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.3),
    paddingHorizontal: wp(4),
  },
  menuIconCircle: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(3),
    backgroundColor: '#F2FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
    padding: wp(1),
  },
  menuIcon: {
    width: wp(6),
    height: wp(6),
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  menuSubtitle: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
  menuArrow: {
    fontSize: fp(20),
    color: Colors.textSecondary,
    marginLeft: wp(2),
  },
  accountCard: {
    backgroundColor: Colors.white,
    margin: wp(5),
    borderRadius: wp(4),
    padding: wp(4),
    marginTop: hp(1),
    marginBottom: hp(1),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatarCircle: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(7),
    backgroundColor: '#F2FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  avatar: {
    width: wp(9),
    height: wp(9),
  },
  accountInfo: {
    flex: 1,
  },
  userName: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  userEmail: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  badgeRow: {
    flexDirection: 'row',
    marginTop: hp(0.3),
  },
  badgePrimary: {
    paddingVertical: hp(0.2),
  },
  badgePrimaryText: {
    fontSize: fp(12),
    color: '#1496A3',
    fontFamily: Fonts.Bold,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1496A3',
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.7),
    borderRadius: wp(2),
    backgroundColor: Colors.white,
    alignSelf: 'flex-start',
    marginTop: hp(0.5),
  },
  editIconSmall: {
    width: wp(3),
    height: wp(3),
    marginRight: wp(1),
  },
  editBtnText: {
    color: '#1496A3',
    fontFamily: Fonts.Bold,
    fontSize: fp(11),
  },
  infoContainer: {
    marginTop: hp(1.5),
    borderWidth: 1,
    borderColor: '#E6F6F6',
    borderRadius: wp(3),
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(2),
    backgroundColor: '#FFFFFF',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconCircle: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: '#F2FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(1.5),
  },
  infoIcon: {
    width: wp(5),
    height: wp(5),
  },
  infoText: {},
  infoTitle: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },
  infoSubtitle: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
});

export default ProfileScreen;
