// HelpSupportScreen.tsx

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
  navigation: NativeStackNavigationProp<RootStackParamList, 'HelpSupport'>;
};

const HelpSupportScreen = ({navigation}: Props) => {
  const renderItem = (
    icon: any,
    title: string,
    subtitle: string,
    onPress?: () => void,
  ) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={icon} style={styles.icon} />
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Support</Text>
        <View style={{width: wp(10)}} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Support Section */}
        <Text style={styles.sectionTitle}>Our Support System</Text>

        {renderItem(Images.chat, 'Chat support', 'Click here for chat support')}

        {renderItem(Images.call, 'Call support', 'Click here for call support')}

        {renderItem(
          Images.email1,
          'Email Support',
          'Click here for email support',
        )}

        {/* NEW: Terms & Privacy */}
        {renderItem(
          Images.terms,
          'Terms & Conditions',
          'Read our terms and conditions',
          () => navigation.navigate('TermsScreen'),
        )}

        {renderItem(
          Images.privacy,
          'Privacy Policy',
          'Read our privacy policy',
          () => navigation.navigate('PrivacyScreen'),
        )}

        {/* Policies */}
        <Text style={[styles.sectionTitle, {marginTop: hp(2)}]}>
          Our policies
        </Text>

        {renderItem(
          Images.document,
          'No Cancelation',
          'once order completed only it can cancel by damage or default case',
        )}

        {renderItem(
          Images.document,
          'Refunds/Returns',
          'Allowed only if product is defective or missing',
        )}

        {renderItem(
          Images.document,
          'Vendor Responsibility',
          'Vendors must maintain updated stock to avoid order rejection.',
        )}
      </ScrollView>
    </View>
  );
};

export default HelpSupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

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
    backgroundColor: '#F7F7F7',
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
    paddingHorizontal: wp(4),
    paddingBottom: hp(4),
  },

  sectionTitle: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    marginBottom: hp(1.5),
    marginTop: hp(1),
    color: Colors.textDark,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp(4),
    borderRadius: wp(3),
    backgroundColor: '#fff',
    marginBottom: hp(1.5),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  icon: {
    width: wp(8),
    height: wp(8),
    marginRight: wp(3),
    resizeMode: 'contain',
  },

  textWrap: {
    flex: 1,
  },

  title: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  subtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
});
