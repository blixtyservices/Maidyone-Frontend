import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import Images from '../../../assets/images';

import {Fonts} from '../../../constants/fonts';
type Props = {
  profileImage: string | null;
  onBackPress: () => void;
  onEditPress: () => void;
  onCameraPress: () => void;
};

const ProfileHeader = ({
  profileImage,
  onBackPress,
  onEditPress,
  onCameraPress,
}: Props) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <TouchableOpacity style={styles.backBtn} onPress={onBackPress}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.profileRow}>
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarContainer}>
            <Image
              source={profileImage ? {uri: profileImage} : Images.user}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
          <TouchableOpacity style={styles.cameraBtn} onPress={onCameraPress}>
            <Image
              source={Images.camera}
              style={styles.cameraIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Nitin Thakur</Text>
          <Text style={styles.profileEmail}>nitin@gmail.com</Text>
          <Text style={styles.profilePhone}>+91 93034 82602</Text>
        </View>
        <TouchableOpacity style={styles.editBtn} onPress={onEditPress}>
          <Image
            source={Images.edit}
            style={styles.editIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1496A3',
    paddingTop:
      Platform.OS === 'ios' ? hp(6) : (StatusBar.currentHeight || 0) + hp(1),
    paddingBottom: hp(3),
    paddingHorizontal: wp(5),
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(3),
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: wp(8),
    height: wp(8),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  placeholder: {
    width: wp(8),
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarContainer: {
    width: wp(18),
    height: wp(18),
    borderRadius: wp(9),
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.white,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(7),
    height: wp(7),
    borderRadius: wp(3.5),
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cameraIcon: {
    width: wp(3.5),
    height: wp(3.5),
  },
  profileInfo: {
    flex: 1,
    marginLeft: wp(4),
  },
  profileName: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  profileEmail: {
    fontSize: fp(13),
    color: 'rgba(255,255,255,0.85)',
    marginTop: hp(0.2),
  },
  profilePhone: {
    fontSize: fp(13),
    color: 'rgba(255,255,255,0.85)',
    marginTop: hp(0.2),
  },
  editBtn: {
    padding: wp(2),
  },
  editIcon: {
    width: wp(4),
    height: wp(4),
    tintColor: Colors.white,
  },
});

export default ProfileHeader;
