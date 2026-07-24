import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../screens/auth/SplashScreen';
import Splash2Screen from '../screens/auth/Splash2Screen';
import Splash3Screen from '../screens/auth/Splash3Screen';
import SignInScreen from '../screens/auth/SignInScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import OtpVerificationScreen from '../screens/auth/OtpVerificationScreen';
import HomeScreen from '../screens/HomeScreens/Home/HomeScreen';
import AllServicesScreen from '../screens/HomeScreens/AllServicesScreen';
import ExploreServicesScreen from '../screens/HomeScreens/ExploreServicesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import MyProfileScreen from '../screens/profile/MyProfileScreen';
import EasyDealWalletScreen from '../screens/profile/EasyDealWalletScreen';
import ManageAddressScreen from '../screens/profile/ManageAddressScreen';
import AddNewAddressScreen from '../screens/profile/AddNewAddressScreen';
import HelpSupportScreen from '../screens/profile/HelpSupportScreen';
import SelectServiceScreen from '../screens/HomeScreens/SelectServiceScreen';
import ServiceDetailScreen from '../screens/HomeScreens/ServiceDetailScreen';
import ScheduleBooking from '../screens/HomeScreens/ScheduleBooking';
import InstantBooking from '../screens/HomeScreens/InstantBooking';
import MyCartScreen from '../screens/HomeScreens/MyCartScreen';
import PaymentScreen from '../screens/HomeScreens/PaymentScreen';
import BookingConfirmScreen from '../screens/HomeScreens/BookingConfirmScreen';
import TermsScreen from '../screens/profile/TermsScreen';
import PrivacyScreen from '../screens/profile/PrivacyScreen';
import OrderHistory from '../screens/profile/OrderHistory';
import PersonalInformationScreen from '../screens/profile/PersonalInformationScreen';
import ChangePasswordScreen from '../screens/profile/ChangePasswordScreen';
import NotificationPreferencesScreen from '../screens/profile/NotificationPreferencesScreen';
import SavedAddressesScreen from '../screens/profile/SavedAddressesScreen';
import PaymentMethodsScreen from '../screens/profile/PaymentMethodsScreen';
import MyBookingScreen from '../screens/profile/MyBookingScreen';
import OffersRewardsScreen from '../screens/profile/OffersRewardsScreen';
import HelpCenterScreen from '../screens/profile/HelpCenterScreen';
import FaqScreen from '../screens/profile/FaqScreen';
import LogoutScreen from '../screens/profile/LogoutScreen';

export type RootStackParamList = {
  Splash1: undefined;
  Splash2: undefined;
  Splash3: undefined;
  SignIn: undefined;
  SignUp: undefined;
  OtpVerification: undefined;
  Home: undefined;
  AllServices: undefined;
  ExploreServices: undefined;
  Profile: undefined;
  MyProfile: undefined;
  EasyDealWallet: undefined;
  ManageAddress: undefined;
  AddNewAddress: undefined;
  HelpSupport: undefined;
  PersonalInformation: undefined;
  ChangePassword: undefined;
  NotificationPreferences: undefined;
  SavedAddresses: undefined;
  PaymentMethods: undefined;
  MyBooking: undefined;
  OffersRewards: undefined;
  HelpCenter: undefined;
  Faq: undefined;
  Logout: undefined;
  SelectService: undefined;
  ServiceDetail: undefined;
  ScheduleBooking: undefined;
  InstantBooking: undefined;
  MyCart: undefined;
  Payment: undefined;
  BookingConfirm: undefined;
  TermsScreen: undefined;
  PrivacyScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash1"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="Splash1" component={SplashScreen} />
      <Stack.Screen name="Splash2" component={Splash2Screen} />
      <Stack.Screen name="Splash3" component={Splash3Screen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AllServices" component={AllServicesScreen} />
      <Stack.Screen name="ExploreServices" component={ExploreServicesScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="MyProfile" component={MyProfileScreen} />
      <Stack.Screen name="EasyDealWallet" component={EasyDealWalletScreen} />
      <Stack.Screen name="ManageAddress" component={ManageAddressScreen} />
      <Stack.Screen name="AddNewAddress" component={AddNewAddressScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="SelectService" component={SelectServiceScreen} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
      <Stack.Screen name="ScheduleBooking" component={ScheduleBooking} />
      <Stack.Screen name="InstantBooking" component={InstantBooking} />
      <Stack.Screen name="MyCart" component={MyCartScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="BookingConfirm" component={BookingConfirmScreen} />
      <Stack.Screen
        name="PersonalInformation"
        component={PersonalInformationScreen}
      />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen
        name="NotificationPreferences"
        component={NotificationPreferencesScreen}
      />
      <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <Stack.Screen name="MyBooking" component={MyBookingScreen} />
      <Stack.Screen name="OffersRewards" component={OffersRewardsScreen} />
      <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
      <Stack.Screen name="Faq" component={FaqScreen} />
      <Stack.Screen name="Logout" component={LogoutScreen} />
      <Stack.Screen name="TermsScreen" component={TermsScreen} />
      <Stack.Screen name="PrivacyScreen" component={PrivacyScreen} />
      <Stack.Screen name="OrderHistory" component={OrderHistory} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
