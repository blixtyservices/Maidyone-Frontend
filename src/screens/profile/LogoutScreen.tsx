import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Logout'>;
};

const LogoutScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Logout</Text>
        <View style={{width: wp(10)}} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Sign out of your account</Text>
        <Text style={styles.description}>
          You can sign out to protect your account. You will need to sign in
          again to continue.
        </Text>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() =>
            navigation.reset({index: 0, routes: [{name: 'SignIn'}]})
          }>
          <Text style={styles.logoutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LogoutScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.white},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
  },
  backIcon: {width: wp(10), height: wp(10)},
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  content: {
    flex: 1,
    padding: wp(5),
  },
  title: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1),
  },
  description: {
    fontSize: fp(14),
    color: Colors.textSecondary,
    lineHeight: fp(20),
    marginBottom: hp(3),
  },
  logoutBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    alignItems: 'center',
  },
  logoutBtnText: {
    fontSize: fp(14),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
});
