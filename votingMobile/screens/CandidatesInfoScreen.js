import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import styles from './styles/CandidatesInfoScreenStyles';

const CandidatesInfoScreen = ({ route, navigation }) => {
  const { candidate } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrow}>
          <Icon name="arrow-left" size={29} color="#FFC72C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Candidate Info</Text>
      </View>

      {/* Overlapping Profile Photo */}
      <View style={styles.profileWrapper}>
        {candidate.photo ? (
          <Image source={{ uri: candidate.photo }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder} />
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.name}>
          {candidate.first_name} {candidate.last_name}
        </Text>
        <Text style={styles.position}>
          {candidate.position?.name || 'No Position'}
        </Text>

        <View style={styles.sectionBox}>
          <Text style={styles.sectionTitle}>Program</Text>
          <Text style={styles.sectionContent}>
            {candidate.program || 'N/A'}
          </Text>

          <Text style={styles.sectionTitle}>Year Level</Text>
          <Text style={styles.sectionContent}>
            {candidate.year_level || 'N/A'}
          </Text>

          <Text style={styles.sectionTitle}>Achievements</Text>
          <Text style={styles.sectionContent}>
            {candidate.achievements || 'No achievements available.'}
          </Text>

          <Text style={styles.sectionTitle}>Experience</Text>
          <Text style={styles.sectionContent}>
            {candidate.experience || 'No experience information available.'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default CandidatesInfoScreen;
