export const simpleHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
};

export const PUZZLES = [
  {
    id: 1,
    title: "Firewall Breach",
    description: "Specter has erected a Level 5 Firewall. To bypass it, you need the admin override code. A sticky note on the server rack says: 'My favorite year, followed by my pet's name (Fluffy), ending with a special character (!). The year is the start of the Unix epoch.'",
    hints: [
      "The Unix epoch started on January 1, 1970.",
      "Combine the year, the pet's name, and the exclamation mark."
    ],
    answerHash: "914349654", // 1970FLUFFY!
    type: "text",
  },
  {
    id: 2,
    title: "Encrypted Transmission",
    description: "We intercepted a message from Specter: 'KHOOR ZRUOG'. It appears to be encrypted with a Caesar cipher, shifted by 3. Decrypt it to reveal the access phrase.",
    hints: [
      "A Caesar cipher shifts each letter by a fixed number of positions.",
      "Shift each letter back by 3 (K -> H, H -> E, etc.).",
      "The decrypted phrase is common and friendly."
    ],
    answerHash: "568232580", // HELLO WORLD
    type: "text",
  },
  {
    id: 3,
    title: "Digital Forensics Investigation",
    description: "Analyze the cybersecurity analyst's workstation. Combine the clues to determine the hidden code.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    hints: [
      "The terminal shows 'ping -c 4 server'. The sticky note says 'Multiply packets by attempts'.",
      "Find the number of attempts on the calendar and the multiplier on the calculator."
    ],
    answerHash: "48819", // 168
    type: "text",
  },
  {
    id: 4,
    title: "Network Reconstruction",
    description: "Rebuild the corporate network topology to allow secure communication. Submit the first letter of each component in order.",
    hints: [
      "The firewall must always be between the router and the server.",
      "The switch must be placed before the router."
    ],
    answerHash: "64429600", // CSRFD
    type: "text",
  },
  {
    id: 5,
    title: "Network Traffic Analysis",
    description: "Players are shown a simulated network traffic monitor with multiple requests. Traffic log: GET /login, POST /api/data, GET /admin, GET /dashboard, POST /upload. Clue: 'Specter attempted to access a restricted route.' Players must identify the suspicious endpoint.",
    hints: [
      "Look for a route that should normally be restricted.",
      "Admin routes are usually protected."
    ],
    answerHash: "62130991", // ADMIN
    type: "text",
  },
  {
    id: 6,
    title: "Advanced Log Analysis",
    description: "Analyze the server log file to identify the attacker's IP address.",
    hints: [
      "Find the IP that appears in unauthorized login, privilege escalation, and firewall trigger.",
      "Privilege escalation means an attacker is trying to gain admin rights."
    ],
    answerHash: "-2051273254", // 192.168.1.105
    type: "text",
  },
  {
    id: 7,
    title: "Packet Decoder",
    description: "Intercepted packet data: 66 82 69 65 67 72. Convert these ASCII values to text to reveal the payload.",
    hints: [
      "Use an ASCII table to convert the numbers.",
      "66 = B, 82 = R...",
      "The resulting word is the correct access key."
    ],
    answerHash: "1967372881", // BREACH
    type: "text",
  },
  {
    id: 8,
    title: "Image Steganography",
    description: "There is a hidden message embedded in the metadata of this image. Use the 'Analyze Metadata' tool to find the secret password. The password appears to be encoded.",
    imageUrl: "https://images.unsplash.com/photo-1510511459019-5dda7724fd82?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    hints: [
      "Click the 'Analyze Metadata' button.",
      "Look for the 'Comment' field.",
      "The text ends with an equals sign (=), which is a common padding character for Base64 encoding."
    ],
    answerHash: "67793519", // GHOST
    type: "text",
  },
  {
    id: 9,
    title: "Directory Traversal",
    description: "Navigate through the file system to find the 'config.json' file. The root password is hidden inside.",
    hints: [
      "Use '..' to go up a directory.",
      "Look in the 'secret' folder."
    ],
    answerHash: "-15283359", // ROOT_ACCESS
    type: "text",
  },
  {
    id: 10,
    title: "Firewall Rule Investigation",
    description: "Analyze firewall rules and traffic logs together to determine which rule is blocking the attack.",
    hints: [
      "HTTP uses port 80.",
      "Look for a 'Deny' rule matching the port."
    ],
    answerHash: "66", // B
    type: "text",
  },
  {
    id: 11,
    title: "Hash Comparison",
    description: "The password hash is '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'. Crack it. (Hint: It's a very common password).",
    hints: [
      "Try common passwords like '123456' or 'password'.",
      "It is 8 characters long."
    ],
    answerHash: "1999612571", // PASSWORD
    type: "text",
  },
  {
    id: 12,
    title: "Frequency Cipher Puzzle",
    description: "Players see a scrambled message. Encrypted text: ZHOFRPH WR WKH V\\VWHP. Clue: 'This message was encrypted using a Caesar cipher with a shift of 3.' Players must decrypt the message.",
    hints: [
      "Each letter is shifted three places.",
      "Z -> W, H -> E."
    ],
    answerHash: "-1301528763", // WELCOME TO THE SYSTEM
    type: "text",
  },
  {
    id: 13,
    title: "Binary Decoder",
    description: "Players intercept a binary transmission. Binary data: 01001000 01000001 01000011 01001011. Players must convert binary to ASCII.",
    hints: [
      "Binary numbers represent ASCII characters.",
      "Convert each 8-bit binary number to a letter."
    ],
    answerHash: "2209569", // HACK
    type: "text",
  },
  {
    id: 14,
    title: "Logic Grid Puzzle",
    description: "Players must determine which server Specter compromised. Clues: Server A uses Linux, Server B uses Windows, Server C uses Linux. Only one server had an open SSH port. Clue: 'The compromised server runs Linux and has SSH open.' Players see SSH status: Server A – Closed, Server B – Open, Server C – Open. Which server was compromised?",
    hints: [
      "SSH usually runs on Linux servers.",
      "Combine the clues."
    ],
    answerHash: "67", // C
    type: "text",
  },
  {
    id: 15,
    title: "Pattern Recognition",
    description: "Players see a password pattern used by Specter. Sequence: alpha1, alpha3, alpha5, alpha7, alpha?. Players must identify the next password.",
    hints: [
      "Look at the number pattern.",
      "Numbers increase by 2."
    ],
    answerHash: "1933536955", // ALPHA9
    type: "text",
  },
  {
    id: 16,
    title: "Magic Square Puzzle",
    description: "Players see a 3x3 number grid: [8 1 6], [3 5 7], [4 9 ?]. Clue: All rows must add to the same number. Players must find the missing value.",
    hints: [
      "Calculate the sum of the first row.",
      "The sum is 15. Make the last row equal 15."
    ],
    answerHash: "50", // 2
    type: "text",
  },
  {
    id: 17,
    title: "Port Identification",
    description: "Players see a port scan report. Results: 22 open, 80 open, 443 open, 25 open. Clue: Specter is hosting a secure web server. Players must identify the correct port.",
    hints: [
      "HTTPS traffic uses a secure port.",
      "Port 443 is the default for HTTPS."
    ],
    answerHash: "51635", // 443
    type: "text",
  },
  {
    id: 18,
    title: "Hexadecimal Decoder",
    description: "Players intercept a hexadecimal message. Hex values: 43 4F 44 45. Players must convert hex to ASCII.",
    hints: [
      "Hexadecimal values represent ASCII characters.",
      "Convert each hex value to a letter."
    ],
    answerHash: "2074093", // CODE
    type: "text",
  },
  {
    id: 19,
    title: "Hidden Pattern Puzzle",
    description: "Players see a sequence of numbers. Sequence: 3, 6, 12, 24, ?. Clue: 'The pattern doubles every step.' Players must determine the next number.",
    hints: [
      "Each number is multiplied by 2.",
      "Follow the pattern."
    ],
    answerHash: "1668", // 48
    type: "text",
  },
  {
    id: 20,
    title: "Final System Lock",
    description: "Players must identify the correct system unlock phrase from multiple clues. Clues appear on the screen: Clue 1: 'Specter fears one thing.' Clue 2: 'The firewall message earlier said: GUARD MODE ACTIVE.' Clue 3: 'The protocol protecting the system shares the same name.' Players must enter the system restore phrase.",
    hints: [
      "Combine 'CYBER' and 'GUARD'.",
      "Format: Two words, separated by a space."
    ],
    answerHash: "1260586974", // CYBER GUARD
    type: "text",
  }
];

export const checkAnswer = (puzzleId: number, input: string): boolean => {
  const puzzle = PUZZLES.find((p) => p.id === puzzleId);
  if (!puzzle) return false;
  
  const normalizedInput = input.trim().toUpperCase();

  // Check hash
  if (simpleHash(normalizedInput) === puzzle.answerHash) return true;
  
  return false;
};
