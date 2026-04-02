import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'EasyDealWallet'>;
};

const EasyDealWalletScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      {/* ✅ FIXED STATUS BAR */}
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          {/* ✅ SAME SIZE AS PROFILE */}
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Easy Deal Wallet</Text>

        <View style={{width: wp(10)}} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Wallet Card */}
        <View style={styles.walletCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>₹ 2,450</Text>

          <View style={styles.walletActions}>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={styles.actionText}>Add Money</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtnOutline}>
              <Text style={styles.actionTextOutline}>Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.quickRow}>
            <TouchableOpacity style={styles.quickItem}>
              <Image source={Images.user1} style={styles.quickIcon} />
              <Text style={styles.quickText}>Send</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickItem}>
              <Image source={Images.mail} style={styles.quickIcon} />
              <Text style={styles.quickText}>Request</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickItem}>
              <Image source={Images.user} style={styles.quickIcon} />
              <Text style={styles.quickText}>History</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

          {[1, 2, 3].map((item, index) => (
            <View key={index} style={styles.transactionItem}>
              <View>
                <Text style={styles.transactionTitle}>Payment #{item}</Text>
                <Text style={styles.transactionDate}>12 Feb 2025</Text>
              </View>

              <Text style={styles.transactionAmount}>₹ {item * 250}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default EasyDealWalletScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  // ✅ HEADER LIKE PROFILE SCREEN (NO GREEN BG)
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

  // ✅ SAME AS PROFILE
  backIcon: {
    width: wp(10),
    height: wp(10),
  },

  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark, // ✅ dark text like profile
  },

  scrollContent: {
    paddingBottom: hp(5),
  },

  // Wallet Card (UNCHANGED)
  walletCard: {
    margin: wp(5),
    backgroundColor: '#1496A3',
    borderRadius: wp(5),
    padding: wp(5),
  },

  balanceLabel: {
    color: '#D1FAE5',
    fontSize: fp(14),
  },

  balanceAmount: {
    color: '#fff',
    fontSize: fp(26),
    fontFamily: Fonts.ExtraBold,
    marginVertical: hp(1),
  },

  walletActions: {
    flexDirection: 'row',
    marginTop: hp(2),
  },

  actionBtn: {
    backgroundColor: '#fff',
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    borderRadius: wp(3),
    marginRight: wp(3),
  },

  actionText: {
    color: '#1496A3',
    fontFamily: Fonts.Bold,
  },

  actionBtnOutline: {
    borderWidth: 1,
    borderColor: '#fff',
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    borderRadius: wp(3),
  },

  actionTextOutline: {
    color: '#fff',
    fontFamily: Fonts.Bold,
  },

  section: {
    paddingHorizontal: wp(5),
    marginTop: hp(2),
  },

  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },

  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  quickItem: {
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: wp(4),
    borderRadius: wp(3),
    width: '30%',
  },

  quickIcon: {
    width: wp(8),
    height: wp(8),
    marginBottom: hp(0.5),
    resizeMode: 'contain',
  },

  quickText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
  },

  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  transactionTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  transactionDate: {
    fontSize: fp(12),
    color: Colors.textSecondary,
  },

  transactionAmount: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
});
