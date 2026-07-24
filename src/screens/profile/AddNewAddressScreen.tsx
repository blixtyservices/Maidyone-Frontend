import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import {Fonts} from '../../constants/fonts';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddNewAddress'>;
};

const states = [
  'Andhra Pradesh',
  'Bihar',
  'Delhi',
  'Gujarat',
  'Karnataka',
  'Maharashtra',
  'Rajasthan',
  'Tamil Nadu',
  'Uttar Pradesh',
  'West Bengal',
];

const cities: Record<string, string[]> = {
  'Andhra Pradesh': ['Hyderabad', 'Visakhapatnam', 'Vijayawada'],
  Bihar: ['Patna', 'Gaya', 'Muzaffarpur'],
  Delhi: ['New Delhi', 'Dwarka', 'Rohini'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara'],
  Karnataka: ['Bangalore', 'Mysore', 'Mangalore'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
  Rajasthan: ['Jaipur', 'Udaipur', 'Jodhpur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  'Uttar Pradesh': ['Lucknow', 'Noida', 'Agra'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur'],
};

const streets: string[] = [
  'MG Road',
  'Park Street',
  'Main Street',
  'Station Road',
  'Church Street',
  'Ring Road',
  'Highway Road',
  'Market Road',
];

const AddNewAddressScreen = ({navigation}: Props) => {
  const [deliveryOption, setDeliveryOption] = useState('Home');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStreet, setSelectedStreet] = useState('');

  const [stateDropdown, setStateDropdown] = useState(false);
  const [cityDropdown, setCityDropdown] = useState(false);
  const [streetDropdown, setStreetDropdown] = useState(false);

  const deliveryOptions = ['Home', 'Office', 'Other'];

  const handleSave = () => {
    navigation.goBack();
  };

  const renderDropdownModal = (
    visible: boolean,
    onClose: () => void,
    data: string[],
    onSelect: (item: string) => void,
  ) => (
    <Modal transparent visible={visible} animationType="fade">
      <TouchableOpacity style={styles.dropdownOverlay} onPress={onClose}>
        <View style={styles.dropdownContainer}>
          <FlatList
            data={data}
            keyExtractor={item => item}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}>
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Adderess</Text>
        <View style={{width: wp(10)}} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Select Delivery Option */}
        <Text style={styles.sectionTitle}>Select Delivery Option</Text>
        <View style={styles.optionsRow}>
          {deliveryOptions.map(option => (
            <TouchableOpacity
              key={option}
              style={styles.radioRow}
              onPress={() => setDeliveryOption(option)}>
              <View style={styles.radioOuter}>
                {deliveryOption === option && (
                  <View style={styles.radioInner} />
                )}
              </View>
              <Text style={styles.radioLabel}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Name */}
        <Text style={styles.fieldLabel}>Name</Text>
        <View style={styles.inputRow}>
          <Image source={Images.profile} style={styles.inputIcon} />
          <TextInput
            style={styles.textInput}
            placeholder="enter name"
            placeholderTextColor={Colors.textSecondary}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Phone Number */}
        <Text style={styles.fieldLabel}>Phone Number</Text>
        <View style={styles.phoneRow}>
          <View style={styles.countryCode}>
            <Text style={styles.countryCodeText}>+91</Text>
          </View>
          <View style={styles.phoneDivider} />
          <TextInput
            style={styles.phoneInput}
            placeholder="enter mobile number"
            placeholderTextColor={Colors.textSecondary}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* State */}
        <Text style={styles.fieldLabel}>State</Text>
        <TouchableOpacity
          style={styles.dropdownRow}
          onPress={() => setStateDropdown(true)}>
          <Image source={Images.address} style={styles.inputIcon} />
          <Text
            style={[
              styles.dropdownText,
              !selectedState && styles.placeholderText,
            ]}>
            {selectedState || 'select'}
          </Text>
          <Image source={Images.dropdown} style={styles.dropdownIcon} />
        </TouchableOpacity>

        {/* City */}
        <Text style={styles.fieldLabel}>City</Text>
        <TouchableOpacity
          style={styles.dropdownRow}
          onPress={() => {
            if (selectedState) setCityDropdown(true);
          }}>
          <Image source={Images.address} style={styles.inputIcon} />
          <Text
            style={[
              styles.dropdownText,
              !selectedCity && styles.placeholderText,
            ]}>
            {selectedCity || 'select'}
          </Text>
          <Image source={Images.dropdown} style={styles.dropdownIcon} />
        </TouchableOpacity>

        {/* Street */}
        <Text style={styles.fieldLabel}>Street (include house number)</Text>
        <TouchableOpacity
          style={styles.dropdownRow}
          onPress={() => setStreetDropdown(true)}>
          <Image source={Images.address} style={styles.inputIcon} />
          <Text
            style={[
              styles.dropdownText,
              !selectedStreet && styles.placeholderText,
            ]}>
            {selectedStreet || 'select'}
          </Text>
          <Image source={Images.dropdown} style={styles.dropdownIcon} />
        </TouchableOpacity>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>SAVE</Text>
        </TouchableOpacity>
      </View>

      {/* Dropdown Modals */}
      {renderDropdownModal(stateDropdown, () => setStateDropdown(false), states, item => {
        setSelectedState(item);
        setSelectedCity('');
      })}
      {renderDropdownModal(
        cityDropdown,
        () => setCityDropdown(false),
        cities[selectedState] || [],
        setSelectedCity,
      )}
      {renderDropdownModal(streetDropdown, () => setStreetDropdown(false), streets, setSelectedStreet)}
    </View>
  );
};

export default AddNewAddressScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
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
    backgroundColor: Colors.white,
  },
  backIcon: {
    width: wp(10),
    height: wp(10),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  content: {
    paddingHorizontal: wp(5),
    paddingTop: hp(3),
    paddingBottom: hp(4),
  },
  sectionTitle: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(3),
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: wp(8),
  },
  radioOuter: {
    width: wp(5),
    height: wp(5),
    borderRadius: wp(2.5),
    borderWidth: 2,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
  radioInner: {
    width: wp(2.8),
    height: wp(2.8),
    borderRadius: wp(1.4),
    backgroundColor: Colors.primary,
  },
  radioLabel: {
    fontSize: fp(14),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
  fieldLabel: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1),
    marginTop: hp(1),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.5),
    backgroundColor: Colors.white,
    marginBottom: hp(1),
  },
  inputIcon: {
    width: wp(6),
    height: wp(6),
    marginRight: wp(3),
    tintColor: Colors.primary,
    resizeMode: 'contain',
  },
  textInput: {
    flex: 1,
    fontSize: fp(13),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
    padding: 0,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    backgroundColor: Colors.white,
    marginBottom: hp(1),
    overflow: 'hidden',
  },
  countryCode: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.8),
    backgroundColor: Colors.white,
  },
  countryCodeText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  phoneDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#E5E7EB',
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: wp(3),
    fontSize: fp(13),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
    padding: 0,
    paddingVertical: hp(1.8),
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1.8),
    backgroundColor: Colors.white,
    marginBottom: hp(1),
  },
  dropdownText: {
    flex: 1,
    fontSize: fp(13),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
  placeholderText: {
    color: Colors.textSecondary,
  },
  dropdownIcon: {
    width: wp(3),
    height: wp(3),
    tintColor: Colors.textSecondary,
  },
  bottomSection: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(3),
    paddingTop: hp(1),
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: hp(2),
    borderRadius: wp(3),
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  dropdownOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    width: wp(80),
    maxHeight: hp(40),
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    paddingVertical: hp(1),
  },
  dropdownItem: {
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(5),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: {
    fontSize: fp(14),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
});
