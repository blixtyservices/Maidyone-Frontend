// MyProfileScreen.tsx

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Platform,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MyProfile'>;
};

const MyProfileScreen = ({navigation}: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // ⚠️ No external lib → only mock behavior possible
  const openCamera = () => {
    Alert.alert('Camera', 'Camera functionality requires native module.');
    setImageUri(null);
  };

  const openGallery = () => {
    Alert.alert('Gallery', 'Gallery functionality requires native module.');
    setImageUri(null);
  };

  const handleCameraPress = () => {
    Alert.alert('Change Profile Picture', '', [
      {text: 'Take Photo', onPress: openCamera},
      {text: 'Choose from Gallery', onPress: openGallery},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const handleUpdate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowModal(true);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{width: wp(10)}} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={imageUri ? {uri: imageUri} : Images.user}
              style={styles.profileImage}
              resizeMode="cover"
            />
            <TouchableOpacity
              style={styles.cameraBtn}
              onPress={handleCameraPress}>
              <Image source={Images.camera} style={styles.cameraIcon} />
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>Mann Sharma</Text>
          <Text style={styles.profileEmail}>mannsharma@gmail.com</Text>
        </View>

        {/* Username */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Username</Text>
          <View style={styles.inputBox}>
            <Image
              source={Images.user1}
              style={styles.inputIcon}
              resizeMode="contain"
            />
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter Name"
              placeholderTextColor={Colors.textSecondary}
            />
          </View>
        </View>

        {/* Email */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Email Address</Text>
          <View style={styles.inputBox}>
            <Image source={Images.mail} style={styles.inputIcon} resizeMode="contain" />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="example@gmail.com"
              placeholderTextColor={Colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Phone */}
        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Phone Number</Text>
          <View style={styles.inputBox}>
            <Text style={styles.countryCodeText}>+91</Text>
            <View style={styles.phoneDivider} />
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Enter mobile number"
              placeholderTextColor={Colors.textSecondary}
            />
          </View>
        </View>

        {/* Button */}
        <View style={styles.buttonWrapper}>
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={handleUpdate}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.updateBtnText}>UPDATE</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Success Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Image source={Images.success} style={styles.modalIcon} />
            <Text style={styles.modalTitle}>Profile Updated</Text>
            <Text style={styles.modalMessage}>
              Your profile has been updated successfully!
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => setShowModal(false)}>
              <Text style={styles.modalBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MyProfileScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.white},

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
  },

  backIcon: {width: wp(10), height: wp(10), resizeMode: 'contain'},

  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  scrollContent: {paddingBottom: hp(5), flexGrow: 1},

  profileSection: {alignItems: 'center', paddingVertical: hp(3)},

  profileImageWrapper: {position: 'relative', marginBottom: hp(1.5)},

  profileImage: {
    width: wp(28),
    height: wp(28),
    borderRadius: wp(14),
    backgroundColor: '#F2FAFB',
  },

  cameraBtn: {
    position: 'absolute',
    bottom: hp(0.5),
    right: 0,
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraIcon: {width: wp(4), height: wp(4), tintColor: Colors.white, resizeMode: 'contain'},

  profileName: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  profileEmail: {
    fontSize: fp(13),
    color: Colors.textSecondary,
  },

  fieldContainer: {
    paddingHorizontal: wp(5),
    marginBottom: hp(2),
  },

  fieldLabel: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    marginBottom: hp(0.8),
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingHorizontal: wp(3),
    backgroundColor: '#F9FAFB',
  },

  inputIcon: {
    width: wp(6),
    height: wp(6),
    marginRight: wp(2),
    resizeMode: 'contain',
  },

  input: {
    flex: 1,
    paddingVertical: hp(1.2),
    fontSize: fp(14),
  },

  countryCodeText: {
    marginRight: wp(2),
    fontFamily: Fonts.Medium,
  },

  phoneDivider: {
    width: 1,
    height: hp(2.5),
    backgroundColor: '#E5E7EB',
    marginRight: wp(2),
  },

  buttonWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp(4),
  },

  updateBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(3),
    paddingVertical: hp(1.8),
    marginHorizontal: wp(5),
    alignItems: 'center',
  },

  updateBtnText: {
    color: '#fff',
    fontFamily: Fonts.Bold,
    fontSize: fp(16),
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: wp(75),
    backgroundColor: '#fff',
    borderRadius: wp(5),
    padding: wp(6),
    alignItems: 'center',
  },

  modalIcon: {
    width: wp(25),
    height: wp(25),
    marginBottom: hp(2),
  },

  modalTitle: {
    fontSize: fp(20),
    fontFamily: Fonts.ExtraBold,
    marginBottom: hp(1),
    color: Colors.textDark, // Fixed: Black color for modal title
  },

  modalMessage: {
    textAlign: 'center',
    marginBottom: hp(3),
    color: Colors.textDark, // Fixed: Black color for modal message
  },

  modalBtn: {
    backgroundColor: '#1496A3',
    paddingVertical: hp(1.5),
    borderRadius: wp(7),
    width: '100%',
    alignItems: 'center',
  },

  modalBtnText: {
    color: '#fff',
    fontFamily: Fonts.Bold,
  },
});
