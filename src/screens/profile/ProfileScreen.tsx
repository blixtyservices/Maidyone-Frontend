import React, {useState} from 'react';
import {View, StyleSheet, StatusBar, ScrollView, Alert} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp} from '../../constants/responsive';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import ProfileHeader from './components/ProfileHeader';
import ProfileMenu from './components/ProfileMenu';
import LogoutButton from './components/LogoutButton';
import LogoutModal from './components/LogoutModal';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Profile'>;
};

const ProfileScreen = ({navigation}: Props) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleChangeProfilePicture = () => {
    Alert.alert(
      'Change Profile Picture',
      '',
      [
        {text: 'Take Photo', onPress: () => {}},
        {text: 'Choose from Gallery', onPress: () => {}},
        {text: 'Cancel', style: 'cancel'},
      ],
      {cancelable: true},
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1496A3" barStyle="light-content" />

      <ProfileHeader
        profileImage={profileImage}
        onBackPress={() => navigation.goBack()}
        onEditPress={() => navigation.navigate('MyProfile')}
        onCameraPress={handleChangeProfilePicture}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <ProfileMenu onMenuPress={route => navigation.navigate(route)} />
        <LogoutButton onPress={() => setShowLogoutModal(true)} />
      </ScrollView>

      <LogoutModal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          setShowLogoutModal(false);
          navigation.reset({
            index: 0,
            routes: [{name: 'SignIn'}],
          });
        }}
      />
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
    paddingTop: hp(2.5),
    paddingBottom: hp(2),
  },
});

export default ProfileScreen;
