import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {Colors} from '../../constants/colors';
import {wp, hp, fp, SCREEN_WIDTH} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'OtpVerification'>;
};

const OtpVerificationScreen = ({navigation}: Props) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      } else if (index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleSubmit = () => {
    navigation.replace('SignIn');
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m} : ${s}`;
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

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Image
          source={Images.back}
          style={styles.backIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>O.T.P. Verification</Text>
        <Text style={styles.subtitle}>Enter the code from SMS we sent to</Text>
        <Text style={styles.phone}>+91 9303482602</Text>

        <Text style={styles.timer}>{formatTime(timer)}</Text>

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={styles.otpInput}
              value={digit}
              onChangeText={value => handleOtpChange(value, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
            />
          ))}
        </View>

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive the OTP ? </Text>
          <TouchableOpacity onPress={() => setTimer(60)}>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomBtnContainer}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit</Text>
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
  arcContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? hp(6) : hp(10),
    left: wp(0),
    zIndex: 10,
    padding: wp(2),
  },
  backIcon: {
    width: wp(8),
    height: wp(8),
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: hp(35),
    paddingHorizontal: wp(6),
  },
  title: {
    fontSize: fp(26),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },
  subtitle: {
    fontSize: fp(14),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  phone: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginTop: hp(0.5),
  },
  timer: {
    fontSize: fp(24),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginTop: hp(3),
    marginBottom: hp(3),
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(4),
    marginBottom: hp(3),
  },
  otpInput: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(3),
    borderWidth: 1.5,
    borderColor: Colors.primary,
    fontSize: fp(22),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    backgroundColor: Colors.white,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    fontSize: fp(13),
    color: Colors.textSecondary,
  },
  resendLink: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  bottomBtnContainer: {
    paddingHorizontal: wp(6),
    paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(3),
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: hp(2),
    borderRadius: wp(8),
    alignItems: 'center',
  },
  submitBtnText: {
    color: Colors.white,
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
  },
});

export default OtpVerificationScreen;
