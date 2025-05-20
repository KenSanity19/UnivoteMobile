import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0', paddingTop: 40 },
  header: {
    backgroundColor: '#002D62',
    padding: 20,
  },
  headerText: {
    color: '#FFC72C',
    fontWeight: 'bold',
    fontSize: 20,
    fontFamily: 'monospace',
    marginBottom: 10,
  },
  instructions: {
    color: 'white',
    fontSize: 14,
    fontFamily: 'monospace',
  },
  scrollContainer: {
    padding: 20,
  },
  positionSection: {
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  positionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    fontFamily: 'monospace',
    marginBottom: 5,
  },
  youSelectedText: {
    fontSize: 12,
    marginBottom: 5,
  },
  selectedCandidateImage: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginBottom: 5,
  },
  selectedCandidateName: {
    fontSize: 14,
    color: '#003366',
    fontFamily: 'serif',
  },
  noSelectionText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#666',
  },
  candidateBox: {
    flexDirection: 'row',
    backgroundColor: '#001F4D',
    borderRadius: 5,
    marginBottom: 10,
    overflow: 'hidden',
    padding: 10,
    alignItems: 'center',
  },
  selectedCandidateBox: {
    borderWidth: 2,
    borderColor: '#FFC72C',
  },
  candidateInfo: {
    flex: 3,
    paddingLeft: 10,
  },
  candidateImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  candidateName: {
    color: 'white',
    fontSize: 14,
  },
  castVoteButton: {
    backgroundColor: '#FFC72C',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  castVoteButtonText: {
    fontWeight: 'bold',
    fontSize: 18,
    fontFamily: 'monospace',
    color: '#002D62',
  },
  homeButtonText: {
    color: 'white',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  messageCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 10,
  },
  icon: {
    marginBottom: 20,
  },
  messageText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#002D62',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 28,
  },
  homeButton: {
    paddingHorizontal: 40,
    backgroundColor: '#052b61',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#d9d9d9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#e6e6e6',
    borderRadius: 10,
    width: '80%',
    maxHeight: '70%',
    padding: 20,
  },
  candidatesList: {
    marginVertical: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    backgroundColor: '#FFC72C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
  },
  modalButtonText: {
    color: '#002D62',
    fontWeight: 'bold',
    fontSize: 16,
  },
  boldText: {
    fontWeight: 'bold',
  },
  lighterText: {
    fontWeight: '300',
    color: '#555',
  },
});

export default styles;
