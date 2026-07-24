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
  navigation: NativeStackNavigationProp<RootStackParamList, 'SavedAddresses'>;
};

const SavedAddressesScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Addresses</Text>
        <View style={{width: wp(10)}} />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Manage your saved addresses</Text>
        <Text style={styles.description}>
          Add, remove or update the home and work addresses you use for
          bookings.
        </Text>
      </ScrollView>
    </View>
  );
};

export default SavedAddressesScreen;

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
