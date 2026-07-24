import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'PersonalInformation'
  >;
};

const PersonalInformationScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Personal Information</Text>
        <View style={{width: wp(10)}} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Manage your profile details</Text>
        <Text style={styles.description}>
          Update your full name, email address, phone number, and personal
          details for faster bookings.
        </Text>
      </ScrollView>
    </View>
  );
};

export default PersonalInformationScreen;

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
  },
});
