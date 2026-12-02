import { COURSES, allTopicContexts } from "../data/index"
import { validateCurriculum } from "../lib/validate"

validateCurriculum(COURSES)
const n = allTopicContexts().length
console.log(`✓ Curriculum valid: ${COURSES.length} courses, ${COURSES.reduce((a, c) => a + c.units.length, 0)} units, ${n} topic boxes`)
