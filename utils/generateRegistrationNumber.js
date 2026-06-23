const generateRegistrationNumber = () => {
  return `MER${Date.now()}`;
};

module.exports = generateRegistrationNumber;