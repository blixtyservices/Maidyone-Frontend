import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

const SearchBar = () => {
  return (
    <View style={styles.searchRow}>
      <View style={styles.searchBar}>
        <Image
          source={Images.search}
          style={styles.searchIcon}
          resizeMode="contain"
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search best mentor for you..."
          placeholderTextColor={Colors.textSecondary}
        />
      </View>
      <TouchableOpacity style={styles.filterBtn}>
        <Image
          source={Images.filter1}
          style={styles.filterIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    marginBottom: hp(1.5),
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: wp(3),
    height: hp(5.5),
  },
  searchIcon: {
    width: wp(4.5),
    height: wp(4.5),
    marginRight: wp(2),
  },
  searchInput: {
    flex: 1,
    fontSize: fp(12),
    color: Colors.textDark,
    padding: 0,
  },
  filterBtn: {
    width: hp(5.5),
    height: hp(5.5),
    borderRadius: wp(50),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    width: wp(5),
    height: wp(5),
  },
});

export default SearchBar;
