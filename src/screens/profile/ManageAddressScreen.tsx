// ManageAddressScreen.tsx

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
  Modal,
  TextInput,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ManageAddress'>;
};

const ManageAddressScreen = ({navigation}: Props) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [addVisible, setAddVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [addressText, setAddressText] = useState('');

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'Home',
      icon: Images.home1,
      address: '123, Green Street, New York, USA',
    },
    {
      id: 2,
      type: 'Office',
      icon: Images.office1,
      address: '456, Business Park, California, USA',
    },
  ]);

  const handleDelete = () => {
    setAddresses(prev => prev.filter(i => i.id !== selectedId));
    setMenuVisible(false);
  };

  const handleAdd = () => {
    if (!name || !addressText) return;

    const newItem = {
      id: Date.now(),
      type: name,
      icon: name.toLowerCase().includes('office')
        ? Images.office1
        : Images.home1,
      address: addressText,
    };

    setAddresses(prev => [...prev, newItem]);
    setAddVisible(false);
    setName('');
    setAddressText('');
  };

  const renderCard = (item: any) => (
    <View key={item.id} style={styles.card}>
      <View style={styles.cardLeft}>
        <Image source={item.icon} style={styles.icon} />
        <View>
          <Text style={styles.title}>{item.type}</Text>
          <Text style={styles.address}>{item.address}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => {
          setSelectedId(item.id);
          setMenuVisible(true);
        }}
        style={styles.dotsContainer}>
        <Image source={Images.dots} style={styles.dots} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Manage Address</Text>
        <View style={{width: wp(10)}} />
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={styles.content}>
        {addresses.map(renderCard)}
      </ScrollView>

      {/* Add Button */}
      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddNewAddress' as never)}>
          <Text style={styles.addText}>+ Add New Address</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Modal */}
      <Modal transparent visible={menuVisible} animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setMenuVisible(false)}>
          <View style={styles.menuBox}>
            <TouchableOpacity style={styles.menuItem}>
              <Text>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem} onPress={handleDelete}>
              <Text style={{color: 'red'}}>Delete</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Add Address Modal */}
      <Modal transparent visible={addVisible} animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.addContainer}>
            <Text style={styles.modalTitle}>Add Address</Text>

            <TextInput
              placeholder="Type (Home/Office)"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />

            <TextInput
              placeholder="Enter Address"
              style={[styles.input, {height: hp(10)}]}
              multiline
              value={addressText}
              onChangeText={setAddressText}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setAddVisible(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ManageAddressScreen;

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

  backIcon: {width: wp(10), height: wp(10)},

  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  content: {padding: wp(4)},

  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: wp(4),
    borderRadius: wp(3),
    backgroundColor: '#fff',
    marginBottom: hp(2),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  cardLeft: {flexDirection: 'row', alignItems: 'center', gap: wp(3)},

  icon: {
    width: wp(10),
    height: wp(10),
    resizeMode: 'contain',
  },

  title: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  address: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginTop: hp(0.5),
    width: wp(55),
  },

  dotsContainer: {
    padding: wp(0),
    alignSelf: 'flex-start',
  },

  dots: {
    width: wp(3),
    height: wp(3),
    resizeMode: 'contain',
  },

  bottom: {padding: wp(4)},

  addBtn: {
    backgroundColor: '#1496A3',
    paddingVertical: hp(1.8),
    borderRadius: wp(3),
    alignItems: 'center',
  },

  addText: {
    color: '#fff',
    fontFamily: Fonts.Bold,
    fontSize: fp(16),
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  menuBox: {
    width: wp(40),
    backgroundColor: '#fff',
    borderRadius: wp(3),
    padding: wp(3),
  },

  menuItem: {
    paddingVertical: hp(1.2),
  },

  addContainer: {
    width: wp(85),
    backgroundColor: '#fff',
    borderRadius: wp(4),
    padding: wp(5),
  },

  modalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    marginBottom: hp(2),
    color: Colors.textDark,
  },

  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    padding: wp(3),
    marginBottom: hp(2),
    fontSize: fp(14),
    backgroundColor: '#F9FAFB',
  },

  saveBtn: {
    backgroundColor: '#1496A3',
    padding: hp(1.5),
    borderRadius: wp(3),
    alignItems: 'center',
    marginBottom: hp(1),
  },

  saveBtnText: {
    color: '#fff',
    fontFamily: Fonts.Bold,
    fontSize: fp(16),
  },

  cancelBtn: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    alignItems: 'center',
    width: '100%',
  },

  cancelBtnText: {
    color: Colors.textDark,
    fontFamily: Fonts.Bold,
    fontSize: fp(16),
  },
});
