import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {Colors} from '../../constants/colors';
import {wp, hp, fp, SCREEN_WIDTH} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SignUp'>;
};

const SignUpScreen = ({navigation}: Props) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignUp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OtpVerification');
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <View style={styles.arcContainer}>
        <Svg width={SCREEN_WIDTH} height={hp(42)}>
          <Circle
            cx={SCREEN_WIDTH * 0.83}
            cy={-SCREEN_WIDTH * 0.31}
            r={SCREEN_WIDTH * 0.9}
            fill={Colors.primary}
          />
        </Svg>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.headerSpace} />

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Fill your information below or register{'\n'}with your social
            accounts
          </Text>

          <Text style={styles.label}>Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone..."
              placeholderTextColor={Colors.textSecondary}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <Text style={styles.label}>Phone</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone..."
              placeholderTextColor={Colors.textSecondary}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Enter your password..."
              placeholderTextColor={Colors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={secureText}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setSecureText(!secureText)}>
              <Image
                source={secureText ? Images.eyeoff : Images.eyeon}
                style={styles.eyeImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password</Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or sign with</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn}>
              <Image
                source={Images.google}
                style={styles.socialIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}>
              <Image
                source={Images.apple}
                style={styles.socialIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}>
              <Image
                source={Images.facebook}
                style={styles.socialIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.bottomBtnContainer}>
        <TouchableOpacity
          style={styles.signUpBtn}
          onPress={handleSignUp}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.signUpBtnText}>Sign up</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: {
    flex: 1,
  },
  arcContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  scrollContent: {
    paddingHorizontal: wp(6),
    paddingBottom: hp(12),
  },
  headerSpace: {
    height: hp(29),
  },
  title: {
    fontSize: fp(28),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    textAlign: 'center',
    marginBottom: hp(0.5),
  },
  subtitle: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: hp(0.5),
  },
  label: {
    fontSize: fp(14),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
    marginBottom: hp(0.8),
    marginTop: hp(1),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3E6EA',
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: wp(4),
    height: hp(6.5),
  },
  input: {
    flex: 1,
    fontSize: fp(14),
    color: Colors.textDark,
    height: '100%',
    padding: 0,
  },
  passwordInput: {
    paddingRight: wp(10),
  },
  eyeIcon: {
    position: 'absolute',
    right: wp(4),
    padding: wp(1),
  },
  eyeImage: {
    width: wp(5.5),
    height: wp(5.5),
    tintColor: Colors.textSecondary,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: hp(1),
  },
  forgotPasswordText: {
    fontSize: fp(13),
    color: Colors.primary,
    fontFamily: Fonts.Medium,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(2.5),
    marginBottom: hp(2),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    marginHorizontal: wp(3),
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(6),
    marginBottom: hp(2),
  },
  socialBtn: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  socialIcon: {
    width: wp(6),
    height: wp(6),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp(1),
  },
  footerText: {
    fontSize: fp(13),
    color: Colors.textSecondary,
  },
  footerLink: {
    fontSize: fp(13),
    color: Colors.primary,
    fontFamily: Fonts.Bold,
  },
  bottomBtnContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: wp(6),
    paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(3),
    backgroundColor: Colors.white,
  },
  signUpBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: hp(2),
    borderRadius: wp(8),
    alignItems: 'center',
  },
  signUpBtnText: {
    color: Colors.white,
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
  },
});

export default SignUpScreen;
