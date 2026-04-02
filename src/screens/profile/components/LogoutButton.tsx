import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import Images from '../../../assets/images';

import {Fonts} from '../../../constants/fonts';
type Props = {
  onPress: () => void;
};

const LogoutButton = ({onPress}: Props) => {
  return (
    <View style={styles.logoutContainer}>
      <TouchableOpacity style={styles.logoutBtn} onPress={onPress}>
        <View style={styles.logoutIconContainer}>
          <Image
            source={Images.logout}
            style={styles.logoutIcon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.logoutText}>LOG OUT</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  logoutContainer: {
    marginTop: hp(3),
    alignItems: 'center',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1496A3',
    borderRadius: wp(2),
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(8),
  },
  logoutIconContainer: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  logoutIcon: {
    width: wp(4.5),
    height: wp(4.5),
  },
  logoutText: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default LogoutButton;
