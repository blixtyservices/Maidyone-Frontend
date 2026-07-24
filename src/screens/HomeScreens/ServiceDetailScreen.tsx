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
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import LinearGradient from 'react-native-linear-gradient';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ServiceDetail'>;
};

const includedServices = [
  'Floor sweeping and mopping',
  'Furniture and table wipe-down',
  'Bed area cleaning',
  'Door & handle sanitization',
  'Trash collection and disposal',
  'Cobweb removal',
  'dust and others',
];

const excludedServices = [
  'Deep stain removal',
  'Heavy furniture shifting',
  'Chemical pest control',
  'Balcony cleaning',
  'Vomit cleaning, upholstery',
  'Heavy furniture shifting',
  'Bio-hazard or medical waste cleaning',
];

const howWeWork = [
  {
    title: 'Plan the Work',
    desc: 'Cleaner reviews the room and prepares for cleaning.',
  },
  {
    title: 'Plan the Work',
    desc: 'Cleaner reviews the room and prepares for cleaning.',
  },
  {
    title: 'Plan the Work',
    desc: 'Cleaner reviews the room and prepares for cleaning.',
  },
];

const faqs = [
  'How long does the room cleaning service take?',
  'Do I need to provide cleaning materials?',
  'Are the cleaners verified?',
  'Can I reschedule or cancel my booking?',
  'What if I am not satisfied with the service?',
  'Do you provide deep cleaning in this service?',
];

const faqAnswers = [
  'A standard room cleaning service typically takes 30-45 minutes depending on the size of the room and the level of cleaning required.',
  'No, our cleaners come fully equipped with all necessary cleaning materials and equipment.',
  'Yes, all our cleaners undergo thorough background checks and are professionally trained before being assigned to any job.',
  'Yes, you can reschedule or cancel your booking up to 2 hours before the scheduled time without any charges.',
  'We offer a 100% satisfaction guarantee. If you are not satisfied, we will re-clean at no extra cost.',
  'Deep cleaning is a separate service. This standard cleaning covers basic room cleaning. You can add deep cleaning as an additional service.',
];

const addMoreServices = [
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
  {name: 'Window cleaning', price: '₹49', reviews: '2.5k Reviews'},
];

const ServiceDetailScreen = ({navigation}: Props) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(prev => (prev === index ? null : index));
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
        <Text style={styles.headerTitle}>Service Detail</Text>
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
                  style={[styles.bannerPillIcon, {tintColor: undefined}]}
                  resizeMode="contain"
                />
                <Text style={styles.bannerPillText}>4.8 Rated</Text>
              </View>
            </View>
          </View>
          <Image
            source={Images.splash2}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* Title & Price */}
        <View style={styles.titleSection}>
          <Text style={styles.serviceTitle}>Room Cleaning</Text>
          <Text style={styles.servicePrice}>Starting at ₹199</Text>
          <View style={styles.ratingRow}>
            <Image
              source={Images.star}
              style={styles.ratingStarIcon}
              resizeMode="contain"
            />
            <Text style={styles.ratingText}> 4.8 (2.7k reviews)</Text>
          </View>
        </View>

        {/* Trust text */}
        <Text style={styles.trustText}>
          Trusted by thousands of happy customers.
        </Text>

        {/* Services to choose from */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Services to choose from</Text>
          {includedServices.map((item, index) => (
            <View key={index} style={styles.serviceRow}>
              <Image
                source={Images.tick}
                style={styles.tickIcon}
                resizeMode="contain"
              />
              <Text style={styles.serviceRowText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Services not included */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Services not included</Text>
          {excludedServices.map((item, index) => (
            <View key={index} style={styles.serviceRow}>
              <Image
                source={Images.cross}
                style={styles.crossIcon}
                resizeMode="contain"
              />
              <Text style={styles.serviceRowText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* How We Work */}
        <View style={styles.howWeWorkSection}>
          <Text style={styles.howWeWorkTitle}>How We Work</Text>
          {howWeWork.map((item, index) => (
            <View key={index} style={styles.howWeWorkRow}>
              <View style={styles.howWeWorkIconContainer}>
                <Image
                  source={Images.mop}
                  style={styles.howWeWorkIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.howWeWorkInfo}>
                <Text style={styles.howWeWorkItemTitle}>{item.title}</Text>
                <Text style={styles.howWeWorkItemDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* FAQs */}
        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>FAQs</Text>
          {faqs.map((item, index) => (
            <View key={index}>
              <TouchableOpacity
                style={styles.faqRow}
                onPress={() => toggleFaq(index)}>
                <Text style={styles.faqQuestion}>{item}</Text>
                <Image
                  source={Images.plus}
                  style={[
                    styles.faqPlusIcon,
                    expandedFaq === index && {
                      transform: [{rotate: '45deg'}],
                    },
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              {expandedFaq === index && (
                <View style={styles.faqAnswerContainer}>
                  <Text style={styles.faqAnswerText}>{faqAnswers[index]}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Add more services */}
        <Text
          style={[
            styles.sectionTitle,
            {paddingHorizontal: wp(4), marginTop: hp(2)},
          ]}>
          Add more services
        </Text>
        <View style={styles.addMoreGrid}>
          {addMoreServices.map((item, index) => (
            <View key={index} style={styles.addMoreCard}>
              <View style={styles.addMoreCardContent}>
                <View style={styles.addMoreLeft}>
                  <Text style={styles.addMoreName}>{item.name}</Text>
                  <Text style={styles.addMorePrice}>{item.price}</Text>
                  <Text style={styles.addMoreReviews}>{item.reviews}</Text>
                  <TouchableOpacity style={styles.addMorePlusBtn}>
                    <Image
                      source={Images.plus}
                      style={styles.addMorePlusIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
                <Image
                  source={Images.mop}
                  style={styles.addMoreImage}
                  resizeMode="contain"
                />
              </View>
            </View>
          ))}
        </View>

        {/* Add bottom padding for the floating bar */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Fixed Booking Bar */}
      <View style={styles.fixedBookingBar}>
        <View>
          <Text style={styles.totalLabel}>Total price</Text>
          <Text style={styles.totalPrice}>₹399</Text>
        </View>
        <TouchableOpacity
          style={styles.startBookingBtn}
          onPress={() => navigation.navigate('ScheduleBooking')}>
          <Text style={styles.startBookingText}>Start Booking</Text>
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

  // Title
  titleSection: {
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
  },
  serviceTitle: {
    fontSize: fp(22),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
  },
  servicePrice: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
    marginTop: hp(0.3),
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(0.5),
  },
  ratingStarIcon: {
    width: wp(4),
    height: wp(4),
  },
  ratingText: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    fontFamily: Fonts.Medium,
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

  // Services section
  servicesSection: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(1),
    backgroundColor: '#F9FAFB',
    marginHorizontal: wp(4),
    borderRadius: wp(3),
    marginBottom: hp(1),
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1.2),
    gap: wp(3),
  },
  tickIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: '#1496A3',
  },
  crossIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: '#EF4444',
  },
  serviceRowText: {
    fontSize: fp(13),
    color: Colors.textDark,
    flex: 1,
  },

  // How We Work
  howWeWorkSection: {
    paddingHorizontal: wp(5),
    marginHorizontal: wp(4),
    marginTop: hp(2),
  },
  howWeWorkTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
    marginBottom: hp(2),
  },
  howWeWorkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(2.5),
    gap: wp(4),
  },
  howWeWorkIconContainer: {
    width: wp(14),
    height: wp(14),
    backgroundColor: '#E8F8F8',
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  howWeWorkIcon: {
    width: wp(8),
    height: wp(8),
  },
  howWeWorkInfo: {
    flex: 1,
  },
  howWeWorkItemTitle: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  howWeWorkItemDesc: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: fp(18),
  },

  // FAQs
  faqSection: {
    paddingHorizontal: wp(5),
    marginHorizontal: wp(4),
    marginTop: hp(3),
  },
  faqTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
    marginBottom: hp(2),
  },
  faqRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  faqQuestion: {
    fontSize: fp(13),
    color: '#1496A3',
    flex: 1,
    marginRight: wp(3),
    fontFamily: Fonts.Medium,
  },
  faqPlusIcon: {
    width: wp(4),
    height: wp(4),
    tintColor: '#1496A3',
  },
  faqAnswerContainer: {
    paddingVertical: hp(1),
    paddingHorizontal: wp(2),
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  faqAnswerText: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: fp(18),
  },

  // Add more services grid
  addMoreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: wp(4),
    gap: wp(3),
    marginTop: hp(1.5),
  },
  addMoreCard: {
    width: wp(28),
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    marginBottom: hp(1.5),
    overflow: 'hidden',
  },
  addMoreCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: wp(2),
  },
  addMoreLeft: {
    flex: 1,
  },
  addMoreImage: {
    width: wp(10),
    height: wp(10),
  },
  addMorePlusBtn: {
    width: wp(5),
    height: wp(5),
    borderRadius: wp(1),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(0.5),
  },
  addMorePlusIcon: {
    width: wp(2.5),
    height: wp(2.5),
    tintColor: Colors.white,
  },
  addMoreName: {
    fontSize: fp(10),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  addMorePrice: {
    fontSize: fp(13),
    fontFamily: Fonts.ExtraBold,
    color: '#1496A3',
    marginTop: hp(0.2),
  },
  addMoreReviews: {
    fontSize: fp(8),
    color: Colors.textSecondary,
  },

  // Fixed Booking Bar
  fixedBookingBar: {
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
  },
  totalLabel: {
    fontSize: fp(11),
    color: Colors.textSecondary,
  },
  totalPrice: {
    fontSize: fp(20),
    fontFamily: Fonts.ExtraBold,
    color: '#1496A3',
  },
  startBookingBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingHorizontal: wp(8),
    paddingVertical: hp(1.5),
  },
  startBookingText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  bottomPadding: {
    height: hp(8),
  },
});

export default ServiceDetailScreen;
