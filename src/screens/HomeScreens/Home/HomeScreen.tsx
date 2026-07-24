import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {Colors} from '../../../constants/colors';
import {wp, hp, fp} from '../../../constants/responsive';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../../navigation/AppNavigator';

import Header from './components/Header';
import Banner from './components/Banner';
import SearchBar from './components/SearchBar';
import ServicesGrid from './components/ServicesGrid';
import ExploreServices from './components/ExploreServices';
import MostBooked from './components/MostBooked';
import Rebook from './components/Rebook';
import VerifiedBadges from './components/VerifiedBadges';
import Footer from './components/Footer';
import SideDrawer from './components/SideDrawer';

import {Fonts} from '../../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen = ({navigation}: Props) => {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      <Header
        onProfilePress={() => navigation.navigate('Profile')}
        onMenuPress={() => setDrawerVisible(true)}
        onNotificationPress={() => navigation.navigate('NotificationPreferences')}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Banner />
        <SearchBar />

        {/* Schedule Button */}
        <TouchableOpacity style={styles.scheduleBtn} onPress={() => navigation.navigate('ExploreServices')}>
          <Text style={styles.scheduleBtnText}>Schedule Services</Text>
        </TouchableOpacity>

        <ServicesGrid
          onSeeAll={() => navigation.navigate('ExploreServices')}
          onServicePress={() => navigation.navigate('SelectService')}
        />
        <ExploreServices
          onSeeMore={() => navigation.navigate('ExploreServices')}
          onServicePress={() => navigation.navigate('SelectService')}
        />
        <MostBooked
          onServicePress={() => navigation.navigate('SelectService')}
        />
        <Rebook onServicePress={() => navigation.navigate('SelectService')} />
        <VerifiedBadges />
        <Footer />
      </ScrollView>

      <SideDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        onNavigate={(route) => navigation.navigate(route as never)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(3),
  },
  scheduleBtn: {
    backgroundColor: Colors.primary,
    borderRadius: wp(3),
    paddingVertical: hp(2),
    alignItems: 'center',
    marginBottom: hp(2),
  },
  scheduleBtnText: {
    fontSize: fp(15),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
});

export default HomeScreen;
