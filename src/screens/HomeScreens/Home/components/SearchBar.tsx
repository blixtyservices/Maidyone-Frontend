import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';
import {Fonts} from '../../../../constants/fonts';

const radiusOptions = ['1 km', '3 km', '5 km', '10 km', '15 km', '20 km'];
const priceRanges = [
  '₹0 - ₹199',
  '₹200 - ₹499',
  '₹500 - ₹999',
  '₹1000 - ₹1999',
  '₹2000+',
];

const SearchBar = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [selectedRadius, setSelectedRadius] = useState('5 km');
  const [selectedPrice, setSelectedPrice] = useState('₹0 - ₹199');

  return (
    <>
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
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setShowFilter(true)}>
          <Image
            source={Images.filter1}
            style={styles.filterIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Filter Modal */}
      <Modal
        visible={showFilter}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilter(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Services</Text>
              <TouchableOpacity onPress={() => setShowFilter(false)}>
                <Image
                  source={Images.cross}
                  style={styles.closeIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Radius Section */}
              <Text style={styles.sectionTitle}>Service Radius</Text>
              <View style={styles.optionsGrid}>
                {radiusOptions.map(option => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.optionChip,
                      selectedRadius === option && styles.optionChipActive,
                    ]}
                    onPress={() => setSelectedRadius(option)}>
                    <Text
                      style={[
                        styles.optionChipText,
                        selectedRadius === option && styles.optionChipTextActive,
                      ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Price Range Section */}
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.optionsGrid}>
                {priceRanges.map(option => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.optionChip,
                      selectedPrice === option && styles.optionChipActive,
                    ]}
                    onPress={() => setSelectedPrice(option)}>
                    <Text
                      style={[
                        styles.optionChipText,
                        selectedPrice === option && styles.optionChipTextActive,
                      ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            {/* Buttons */}
            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.resetBtn}
                onPress={() => {
                  setSelectedRadius('5 km');
                  setSelectedPrice('₹0 - ₹199');
                }}>
                <Text style={styles.resetBtnText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyBtn}
                onPress={() => setShowFilter(false)}>
                <Text style={styles.applyBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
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

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    paddingBottom: hp(3),
    maxHeight: hp(60),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  closeIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
    marginTop: hp(1),
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(2),
    marginBottom: hp(2),
  },
  optionChip: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
  },
  optionChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  optionChipText: {
    fontSize: fp(12),
    fontFamily: Fonts.Medium,
    color: Colors.textSecondary,
  },
  optionChipTextActive: {
    color: Colors.white,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2),
  },
  resetBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  applyBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default SearchBar;
