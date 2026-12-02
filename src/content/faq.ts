export type FAQBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface FAQItem {
  id: string;
  question: string;
  answer: FAQBlock[];
}

export interface FAQGroup {
  id: string;
  title: string;
  items: FAQItem[];
}

export const faqGroups: FAQGroup[] = [
  {
    id: 'programme',
    title: 'Programme & Eligibility',
    items: [
      {
        id: 'qualifications',
        question: 'Do I need any qualifications to join this programme?',
        answer: [
          {
            type: 'paragraph',
            text: 'No prior qualifications are required. This programme is suitable for beginners, including those with no previous coaching experience.'
          }
        ]
      },
      {
        id: 'train-the-trainer',
        question: 'Is this the same as a Train the Trainer (TTT) programme?',
        answer: [
          {
            type: 'paragraph',
            text: 'No. The ICF Level 1 ACC Coaching Programme and a Train the Trainer (TTT) programme have different purposes. This programme focuses on developing professional coaching skills rather than training delivery skills.'
          }
        ]
      },
      {
        id: 'programme-purpose',
        question: 'What is the purpose of this programme?',
        answer: [
          {
            type: 'paragraph',
            text: 'The programme equips you with professional coaching skills to support others as they work through challenges, discover their own solutions and achieve their goals.'
          }
        ]
      }
    ]
  },
  {
    id: 'certification',
    title: 'Career & ICF Certification',
    items: [
      {
        id: 'career-opportunities',
        question: 'What can I do after completing the programme?',
        answer: [
          {
            type: 'list',
            items: [
              'Work towards becoming an ICF-credentialed professional coach.',
              'Start building your own coaching practice.',
              'Apply coaching skills at work, especially in leadership, HR, management or training.',
              'Strengthen your communication, listening and people-development skills.'
            ]
          },
          {
            type: 'paragraph',
            text: 'You will receive a Certificate of Completion. The programme also provides a pathway towards the internationally recognised ICF Associate Certified Coach (ACC) credential, subject to meeting ICF requirements.'
          }
        ]
      },
      {
        id: 'acc-requirements',
        question: 'What are the requirements to become an ICF Associate Certified Coach (ACC)?',
        answer: [
          {
            type: 'list',
            items: [
              'Complete 60 hours of ICF-accredited coaching education.',
              'Complete 100 hours of coaching experience with at least eight clients, including at least 75 paid hours.',
              'Complete 10 hours of mentor coaching (included in the FCS programme).',
              'Pass the coaching performance assessment (included in the programme).',
              'Pass the ICF ACC examination.'
            ]
          },
          {
            type: 'paragraph',
            text: 'Meeting the education requirements alone does not automatically grant the ACC credential. You must complete the applicable ICF requirements and apply separately.'
          }
        ]
      }
    ]
  },
  {
    id: 'fees',
    title: 'Programme Fees & Payment',
    items: [
      {
        id: 'programme-fee',
        question: 'What is the programme fee?',
        answer: [
          {
            type: 'paragraph',
            text: 'The total programme fee is RM10,900.'
          },
          {
            type: 'paragraph',
            text: 'The ICF ACC credential application fee is separate: USD175 for ICF members or USD325 for non-members. ICF membership is optional.'
          }
        ]
      },
      {
        id: 'instalments',
        question: 'Can I pay the programme fee by instalments?',
        answer: [
          {
            type: 'paragraph',
            text: 'Yes. The fee can be paid in stages:'
          },
          {
            type: 'table',
            headers: ['Payment stage', 'Amount'],
            rows: [
              ['Non-refundable deposit', 'RM1,000'],
              ['Module 1', 'RM3,300'],
              ['Module 2', 'RM3,300'],
              ['Module 3', 'RM3,300'],
              ['Total', 'RM10,900']
            ]
          },
          {
            type: 'paragraph',
            text: 'The deposit and Module 1 fee (RM4,300 in total) are payable before the programme begins. Module 2 and Module 3 fees are payable before their respective modules start.'
          }
        ]
      }
    ]
  },
  {
    id: 'arrangements',
    title: 'Class Arrangements & Registration',
    items: [
      {
        id: 'class-format',
        question: 'Are classes held on weekdays or weekends? Are they online or in person?',
        answer: [
          {
            type: 'paragraph',
            text: 'Classes are held in person on Fridays and Saturdays. They are not conducted online.'
          }
        ]
      },
      {
        id: 'class-venue',
        question: 'Where are the classes held?',
        answer: [
          {
            type: 'paragraph',
            text: 'Training Room, Wealth Wolves Sdn Bhd'
          },
          {
            type: 'paragraph',
            text: 'H-2-9, Parklane Commercial Hub, Jalan SS 7/26, SS7, 47301 Petaling Jaya, Selangor.'
          }
        ]
      },
      {
        id: 'timetable',
        question: 'When will I receive the detailed timetable?',
        answer: [
          {
            type: 'paragraph',
            text: 'The detailed timetable will be provided closer to the start of the programme.'
          }
        ]
      },
      {
        id: 'registration-deadline',
        question: 'When is the registration deadline?',
        answer: [
          {
            type: 'paragraph',
            text: 'Early registration is encouraged, ideally at least one month before the programme begins. Registration typically closes two weeks before the start of the programme. Places are limited to keep classes small and provide a more personalised learning experience.'
          }
        ]
      }
    ]
  }
];
