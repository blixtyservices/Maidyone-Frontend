import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  FlatList,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import LinearGradient from 'react-native-linear-gradient';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SelectService'>;
};

const homeSizes = [
  {
    label: '1BHK',
    desc: 'Ideal for small homes',
    price: '₹149',
    badge: '',
  },
  {
    label: '2BHK',
    desc: 'Perfect for medium home',
    price: '₹279',
    badge: '',
  },
  {
    label: '3BHK',
    desc: 'Best for larger home',
    price: '₹399',
    badge: 'Most Popular',
  },
  {
    label: '4BHK+',
    desc: 'Extra spacious home',
    price: '₹499',
    badge: '',
  },
];

const includedItems = ['Dusting', 'Mopping', 'Surfaces', 'Corners', 'Toilets'];

const extraIncludes = ['Vomit cleaning', 'Pet Waste', 'Stains', 'Mattress'];

const moreServices = [
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
];

const getServiceImage = (key: string) => {
  switch (key) {
    case 'splash2':
      return Images.splash2;
    default:
      return Images.splash2;
  }
};

const SelectServiceScreen = ({navigation}: Props) => {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [likedServices, setLikedServices] = useState<{[key: number]: boolean}>(
    {},
  );

  const toggleLike = (index: number) => {
    setLikedServices(prev => ({...prev, [index]: !prev[index]}));
  };

  const getSelectedPrice = () => {
    if (selectedSize !== null) {
      return homeSizes[selectedSize].price;
    }
    return '₹0';
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Services</Text>
        <TouchableOpacity
          style={styles.helpBtn}
          onPress={() => navigation.navigate('HelpCenter')}>
          <Image
            source={Images.help1}
            style={styles.helpIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <LinearGradient
          colors={['#0EA5A4', '#D9D9D900']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>Professional</Text>
            <Text style={styles.bannerTitle}>Room{'\n'}cleaning</Text>
            <View style={styles.bannerMeta}>
              <View style={styles.bannerPill}>
                <Image
                  source={Images.clock}
                  style={styles.bannerPillIcon}
                  resizeMode="contain"
                />
                <Text style={styles.bannerPillText}>30 - 45 min</Text>
              </View>
              <View style={styles.bannerPill}>
                <Image
                  source={Images.star}
                  style={styles.bannerPillIcon}
                  resizeMode="contain"
                />
                <Text style={styles.bannerPillText}>4.0 Rated</Text>
              </View>
            </View>
          </View>
          <Image
            source={Images.splash2}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* Trust Badge */}
        <Text style={styles.trustText}>
          Trusted by thousands of happy customers.
        </Text>

        {/* Choose Home Size */}
        <Text style={styles.sectionTitle}>Choose your home size</Text>
        <Text style={styles.sectionSubtitle}>
          Select the option that fit your home size
        </Text>

        {homeSizes.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.sizeCard,
              selectedSize === index && styles.sizeCardSelected,
            ]}
            onPress={() => setSelectedSize(index)}>
            <View style={styles.sizeIconContainer}>
              <Image
                source={Images.bucket1}
                style={styles.sizeIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.sizeInfo}>
              <View style={styles.sizeLabelRow}>
                <Text style={styles.sizeLabel}>{item.label}</Text>
                {item.badge ? (
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.sizeDesc}>{item.desc}</Text>
            </View>
            <Text style={styles.sizePrice}>{item.price}</Text>
            <View
              style={[
                styles.radioOuter,
                selectedSize === index && styles.radioOuterSelected,
              ]}>
              {selectedSize === index && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        {/* What's include - teal tags */}
        <Text style={[styles.sectionTitle, {marginTop: hp(2.5)}]}>
          What's include
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagsRow}>
          {includedItems.map((tag, index) => (
            <View key={index} style={styles.tagTeal}>
              <Text style={styles.tagTealText}>{tag}</Text>
            </View>
          ))}
        </ScrollView>

        {/* What's include - green tags */}
        <Text style={[styles.sectionTitle, {marginTop: hp(2)}]}>
          What's include
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagsRow}>
          {extraIncludes.map((tag, index) => (
            <View key={index} style={styles.tagGreen}>
              <Text style={styles.tagGreenText}>{tag}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Add more services */}
        <Text style={[styles.sectionTitle, {marginTop: hp(2.5)}]}>
          Add more services
        </Text>

        <FlatList
          horizontal
          data={moreServices}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => `more-${i}`}
          contentContainerStyle={styles.moreServicesList}
          renderItem={({item, index}) => (
            <View style={styles.moreCard}>
              <View style={styles.moreCardImageContainer}>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.moreCardImage}
                  resizeMode="cover"
                />
                {/* <TouchableOpacity
                  style={styles.heartBtn}
                  onPress={() => toggleLike(index)}>
                  <Image
                    source={
                      likedServices[index] ? Images.filledheart : Images.heart
                    }
                    style={styles.heartIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity> */}
                <View style={styles.ratingContainer}>
                  <Image
                    source={Images.star1}
                    style={styles.ratingStarIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </View>
              <Text style={styles.moreCardName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.moreCardPrice}>
                Starting at{' '}
                <Text style={styles.moreCardPriceBold}>{item.price}</Text>
              </Text>
              <View style={styles.moreCardFooter}>
                <View style={styles.moreCardTime}>
                  <Image
                    source={Images.clock}
                    style={styles.moreCardTimeIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.moreCardTimeText}>{item.time}</Text>
                </View>
                <TouchableOpacity style={styles.plusBtn}>
                  <Image
                    source={Images.plus}
                    style={styles.plusIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        {/* Add bottom padding for the floating bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Fixed Bottom Buttons Bar */}
      <View style={styles.fixedBottomBar}>
        <TouchableOpacity
          style={styles.serviceDetailsBtn}
          onPress={() => navigation.navigate('ServiceDetail')}>
          <Text style={styles.serviceDetailsBtnText}>Service details</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.nextBtn,
            selectedSize === null && styles.nextBtnDisabled,
          ]}
          onPress={() => {
            if (selectedSize !== null) {
              navigation.navigate('ScheduleBooking');
            }
          }}
          disabled={selectedSize === null}>
          <Text style={styles.nextBtnText}>Next</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingBottom: hp(1.5),
    paddingHorizontal: wp(4),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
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
  helpBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpIcon: {
    width: wp(8),
    height: wp(8),
  },
  scrollContent: {
    paddingBottom: hp(3),
  },

  // Banner
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingLeft: wp(5),
    paddingTop: hp(2),
    overflow: 'hidden',
    minHeight: hp(22),
  },
  bannerContent: {
    flex: 1,
    paddingBottom: hp(5),
  },
  bannerLabel: {
    fontSize: fp(15),
    color: 'rgba(255,255,255,0.8)',
    marginBottom: hp(2),
    fontFamily: Fonts.Bold,
  },
  bannerTitle: {
    fontSize: fp(30),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
    lineHeight: fp(34),
    marginBottom: hp(2),
  },
  bannerMeta: {
    flexDirection: 'row',
    gap: wp(2),
  },
  bannerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp(4),
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    gap: wp(1),
  },
  bannerPillIcon: {
    width: wp(3),
    height: wp(3),
  },
  bannerPillText: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  bannerImage: {
    width: wp(35),
    height: hp(22),
    marginRight: wp(5),
  },

  // Trust
  trustText: {
    fontSize: fp(14),
    color: Colors.textDark,
    textAlign: 'center',
    marginVertical: hp(2),
    fontFamily: Fonts.Medium,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: hp(1.5),
    marginHorizontal: wp(4),
  },

  // Section
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(4),
    marginBottom: hp(0.3),
  },
  sectionSubtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    paddingHorizontal: wp(4),
    marginBottom: hp(1.5),
  },

  // Size Cards
  sizeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: wp(4),
    marginBottom: hp(1.2),
    borderRadius: wp(3),
    padding: wp(3),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  sizeCardSelected: {
    borderColor: '#269D93',
    borderWidth: 1.5,
  },
  sizeIconContainer: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  sizeIcon: {
    width: wp(7),
    height: wp(7),
  },
  sizeInfo: {
    flex: 1,
  },
  sizeLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  sizeLabel: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  badgeContainer: {
    backgroundColor: '#0EA5A4 ',
    borderRadius: wp(1.8),
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.3),
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
    borderColor: '#1496A3', //#1496A3
    borderWidth: 1,
  },
  badgeText: {
    fontSize: fp(9),
    fontFamily: Fonts.Bold,
    color: 'black',
  },
  sizeDesc: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
  sizePrice: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: '#269D93',
    marginRight: wp(3),
  },
  radioOuter: {
    width: wp(5),
    height: wp(5),
    borderRadius: wp(2.5),
    borderWidth: 2,
    borderColor: '#269D93',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: '#269D93',
  },
  radioInner: {
    width: wp(2.5),
    height: wp(2.5),
    borderRadius: wp(1.25),
    backgroundColor: '#269D93',
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    gap: wp(2),
    paddingHorizontal: wp(4),
    marginTop: hp(1),
    paddingBottom: hp(0.5),
  },
  tagTeal: {
    backgroundColor: '#1496A380',
    borderRadius: wp(5),
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
  },
  tagTealText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#FFFFFF',
  },
  tagGreen: {
    backgroundColor: '#F55272B2',
    borderRadius: wp(5),
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
  },
  tagGreenText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#FFFFFF',
  },

  // More Services
  moreServicesList: {
    gap: wp(3),
    paddingHorizontal: wp(4),
    paddingTop: hp(1),
    paddingBottom: hp(1),
  },
  moreCard: {
    width: wp(45),
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
    paddingBottom: hp(0.5),
  },
  moreCardImageContainer: {
    width: '100%',
    height: hp(20),
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  moreCardImage: {
    width: wp(30),
    height: hp(20),
  },
  heartBtn: {
    position: 'absolute',
    top: hp(1),
    right: wp(3),
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    width: wp(5),
    height: wp(5),
  },
  ratingContainer: {
    position: 'absolute',
    bottom: hp(0.8),
    left: wp(2),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#15305F',
    borderRadius: wp(2),
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.4),
    gap: wp(1),
  },
  ratingStarIcon: {
    width: wp(3),
    height: wp(3),
  },
  ratingText: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  plusBtn: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.white,
  },
  moreCardName: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(3),
    marginTop: hp(1),
  },
  moreCardPrice: {
    fontSize: fp(13),
    color: Colors.textDark,
    paddingHorizontal: wp(3),
    marginTop: hp(0.3),
  },
  moreCardPriceBold: {
    fontFamily: Fonts.ExtraBold,
    color: '#1496A3',
    fontSize: fp(15),
  },
  moreCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
  },
  moreCardTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  moreCardTimeIcon: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.textSecondary,
  },
  moreCardTimeText: {
    fontSize: fp(11),
    color: Colors.textSecondary,
  },

  // Fixed Bottom Buttons Bar
  fixedBottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    gap: wp(3),
  },
  serviceDetailsBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  serviceDetailsBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  nextBtn: {
    flex: 1,
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  nextBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  bottomPadding: {
    height: hp(8),
  },
});

export default SelectServiceScreen;
