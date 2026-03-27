// In-memory storage for demo (use database in production)
const childrenStore = new Map<string, ChildData>()

interface ChildData {
  id: string
  studentId: string
  name: string
  className: string
  schoolId: string
  schoolName: string
  parentId: string
  balance: number
  dailyLimit: number | null
  cardNumber: string | null
  createdAt: number
}

// Demo schools data
const demoSchools = [
  { id: 'school_1', name: 'Школа №1', region: 'Ташкент' },
  { id: 'school_2', name: 'Школа №15', region: 'Ташкент' },
  { id: 'school_3', name: 'Школа №45', region: 'Ташкент' },
  { id: 'school_4', name: 'Гимназия №1', region: 'Ташкент' },
  { id: 'school_5', name: 'Лицей №2', region: 'Ташкент' },
]

// Demo student data (in production, this would come from school database)
const demoStudents: Record<string, { name: string; className: string; schoolId: string; schoolName: string }> = {
  '150234': { name: 'Амина Каримова', className: '3-Б', schoolId: 'school_2', schoolName: 'Школа №15' },
  '150892': { name: 'Бехзод Каримов', className: '7-А', schoolId: 'school_2', schoolName: 'Школа №15' },
  '150456': { name: 'Алишер Юсупов', className: '5-В', schoolId: 'school_1', schoolName: 'Школа №1' },
  '150789': { name: 'Диёра Набиева', className: '2-А', schoolId: 'school_3', schoolName: 'Школа №45' },
}

export async function getChildren(parentId: string): Promise<ChildData[]> {
  const children: ChildData[] = []
  childrenStore.forEach((child) => {
    if (child.parentId === parentId) {
      children.push(child)
    }
  })
  return children
}

export async function addChild(parentId: string, data: AddChildData): Promise<ChildData> {
  // Validate student ID
  const studentInfo = demoStudents[data.studentId]
  
  if (!studentInfo) {
    throw new Error('Ученик с таким ID не найден в системе школы')
  }
  
  // Check if already added by this parent
  for (const [, child] of childrenStore) {
    if (child.studentId === data.studentId && child.parentId === parentId) {
      throw new Error('Этот ученик уже добавлен к вашему аккаунту')
    }
  }
  
  // Check limit (max 5 children per parent)
  let count = 0
  for (const [, child] of childrenStore) {
    if (child.parentId === parentId) count++
  }
  if (count >= 5) {
    throw new Error('Максимальное количество детей - 5')
  }
  
  const child: ChildData = {
    id: `child_${Date.now()}`,
    studentId: data.studentId,
    name: studentInfo.name,
    className: studentInfo.className,
    schoolId: studentInfo.schoolId,
    schoolName: studentInfo.schoolName,
    parentId,
    balance: data.balance || 0,
    dailyLimit: data.dailyLimit || null,
    cardNumber: data.cardNumber || null,
    createdAt: Date.now(),
  }
  
  childrenStore.set(child.id, child)
  return child
}

export async function updateChild(parentId: string, childId: string, data: UpdateChildData): Promise<ChildData> {
  const child = childrenStore.get(childId)
  
  if (!child) {
    throw new Error('Ребёнок не найден')
  }
  
  if (child.parentId !== parentId) {
    throw new Error('Нет доступа')
  }
  
  if (data.dailyLimit !== undefined) child.dailyLimit = data.dailyLimit
  if (data.isActive !== undefined) {
    // For demo, we just mark as deleted by setting balance to -1
    if (!data.isActive) child.balance = -1
  }
  
  childrenStore.set(childId, child)
  return child
}

export async function removeChild(parentId: string, childId: string): Promise<void> {
  const child = childrenStore.get(childId)
  
  if (!child) {
    throw new Error('Ребёнок не найден')
  }
  
  if (child.parentId !== parentId) {
    throw new Error('Нет доступа')
  }
  
  childrenStore.delete(childId)
}

export async function validateStudentId(studentId: string): Promise<StudentValidationResult> {
  const student = demoStudents[studentId]
  
  if (!student) {
    return {
      valid: false,
      message: 'Ученик с таким ID не найден',
    }
  }
  
  return {
    valid: true,
    student: {
      studentId,
      name: student.name,
      className: student.className,
      schoolId: student.schoolId,
      schoolName: student.schoolName,
    },
  }
}

export function getDemoSchools() {
  return demoSchools
}

export interface AddChildData {
  studentId: string
  balance?: number
  dailyLimit?: number | null
  cardNumber?: string | null
}

export interface UpdateChildData {
  dailyLimit?: number | null
  isActive?: boolean
}

export interface StudentValidationResult {
  valid: boolean
  message?: string
  student?: {
    studentId: string
    name: string
    className: string
    schoolId: string
    schoolName: string
  }
}
