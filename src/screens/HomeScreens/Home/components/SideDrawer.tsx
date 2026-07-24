import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';
import {Fonts} from '../../../../constants/fonts';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const DRAWER_WIDTH = SCREEN_WIDTH * 0.72;

type DrawerItem = {
  icon: any;
  title: string;
  route: string;
};

type SideDrawerProps = {
  visible: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
};

const drawerItems: DrawerItem[] = [
  {icon: Images.profile_mybookings, title: 'My Bookings', route: 'MyBooking'},
  {icon: Images.profile1, title: 'Repeat Last Service', route: 'Home'},
  {
    icon: Images.profile_savedaddress,
    title: 'My Addresses',
    route: 'ManageAddress',
  },
  {icon: Images.language, title: 'Language', route: 'Home'},
  {icon: Images.setting, title: 'Account Settings', route: 'Profile'},
  {
    icon: Images.profile_terms,
    title: 'Terms & Condition',
    route: 'TermsScreen',
  },
  {icon: Images.privacypolicy, title: 'Privacy & Policy', route: 'PrivacyScreen'},
  {icon: Images.profile_helpcenter, title: 'Help Center', route: 'HelpCenter'},
  {
    icon: Images.profile_notification,
    title: 'Notification',
    route: 'NotificationPreferences',
  },
  {icon: Images.faq, title: "Faq's", route: 'Faq'},
];

const SideDrawer = ({visible, onClose, onNavigate}: SideDrawerProps) => {
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -DRAWER_WIDTH,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.container}>
      {/* Transparent gradient overlay on right side */}
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, {opacity: overlayOpacity}]}>
          <LinearGradient
            colors={[
              'rgba(14,165,164,0.30)',
              'rgba(14,165,164,0.16)',
              'transparent',
            ]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={StyleSheet.absoluteFillObject}
          />
        </Animated.View>
      </TouchableWithoutFeedback>

      <Animated.View style={[styles.drawer, {transform: [{translateX}]}]}>
        <LinearGradient
          colors={['#FFFFFF', '#F5FDFD', '#EDF9F9']}
          start={{x: 0.5, y: 0}}
          end={{x: 0.5, y: 1}}
          style={styles.drawerGradient}>
        <View style={styles.drawerContent}>
          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.profileImageOuter}>
              <View style={styles.profileImageContainer}>
                <Image
                  source={Images.user}
                  style={styles.profileImage}
                  resizeMode="cover"
                />
              </View>
            </View>
            <Text style={styles.profileName}>Hi! Mr. Raj 👋</Text>
            <Text style={styles.profileEmail}>Email.raj@gmail.com</Text>
          </View>

          {/* Menu Items */}
          <ScrollView
            style={styles.menuList}
            showsVerticalScrollIndicator={false}>
            {drawerItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => {
                  onClose();
                  onNavigate(item.route);
                }}>
                <Image
                  source={item.icon}
                  style={styles.menuItemIcon}
                  resizeMode="contain"
                />
                <Text style={styles.menuItemText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Logout Button */}
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => {
              onClose();
              onNavigate('Logout');
            }}>
            <View style={styles.logoutIconCircle}>
              <Image
                source={Images.logout2}
                style={styles.logoutIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
    elevation: 1000,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(14, 165, 164, 0.14)',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: Colors.white,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(3)
        : hp(6),
    borderTopRightRadius: wp(14),
    borderBottomRightRadius: wp(14),
    shadowColor: Colors.primary,
    shadowOffset: {width: 4, height: 0},
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 24,
    overflow: 'hidden',
  },
  drawerContent: {
    flex: 1,
    paddingHorizontal: wp(6),
  },
  drawerGradient: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'flex-start',
    marginBottom: hp(2),
    padding: wp(4),
    borderRadius: wp(6),
    backgroundColor: 'transparent',
  },
  profileImageOuter: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    borderWidth: 2,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  profileImageContainer: {
    width: wp(17),
    height: wp(17),
    borderRadius: wp(8.5),
    overflow: 'hidden',
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    marginTop:5,
  },
  profileName: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  profileEmail: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  menuList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.8),
  },
  menuItemIcon: {
    width: wp(5.5),
    height: wp(5.5),
    marginRight: wp(4),
    tintColor: Colors.primary,
  },
  menuItemText: {
    fontSize: fp(14),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(4),
    paddingRight: wp(6),
    borderRadius: wp(7),
    marginBottom: hp(4),
    alignSelf: 'flex-start',
  },
  logoutIconCircle: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2.5),
  },
  logoutIcon: {
    width: wp(4),
    height: wp(4),
  },
  logoutText: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default SideDrawer;
