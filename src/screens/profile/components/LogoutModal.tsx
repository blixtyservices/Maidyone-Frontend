import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import Images from '../../../assets/images';

import {Fonts} from '../../../constants/fonts';
type Props = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const LogoutModal = ({visible, onClose, onConfirm}: Props) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalIconCircle}>
            <Image
              source={Images.logout}
              style={styles.modalIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.modalTitle}>Logout</Text>
          <Text style={styles.modalSubtitle}>
            Are you sure you want to logout?
          </Text>
          <View style={styles.modalButtonRow}>
            <TouchableOpacity style={styles.modalBtnNo} onPress={onClose}>
              <Text style={styles.modalBtnNoText}>No</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalBtnOk} onPress={onConfirm}>
              <Text style={styles.modalBtnOkText}>Ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: wp(75),
    backgroundColor: Colors.white,
    borderRadius: wp(5),
    alignItems: 'center',
    paddingVertical: hp(3.5),
    paddingHorizontal: wp(5),
  },
  modalIconCircle: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  modalIcon: {
    width: wp(7),
    height: wp(7),
    tintColor: Colors.white,
  },
  modalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.8),
  },
  modalSubtitle: {
    fontSize: fp(14),
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: hp(2.5),
  },
  modalButtonRow: {
    flexDirection: 'row',
    gap: wp(3),
  },
  modalBtnNo: {
    flex: 1,
    paddingVertical: hp(1.4),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#1496A3',
    alignItems: 'center',
  },
  modalBtnNoText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  modalBtnOk: {
    flex: 1,
    paddingVertical: hp(1.4),
    borderRadius: wp(2),
    backgroundColor: '#1496A3',
    alignItems: 'center',
  },
  modalBtnOkText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default LogoutModal;
