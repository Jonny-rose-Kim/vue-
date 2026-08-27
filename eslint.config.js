import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

// ESLint flat config. 위에서 아래로 덮어쓰기 되므로 순서가 중요하다.
export default [
    // 1) 검사할 파일
    {
        name: 'app/files-to-lint',
        files: ['**/*.{js,mjs,vue}'],
    },

    // 2) 검사 제외. 빌드 결과물은 내가 쓴 코드가 아니다.
    {
        name: 'app/files-to-ignore',
        ignores: ['dist/**', 'node_modules/**', 'public/**'],
    },

    // 3) JS 기본 규칙
    js.configs.recommended,

    // 4) Vue SFC 규칙 (배열이라 스프레드가 필요하다)
    ...pluginVue.configs['flat/essential'],

    // 5) 이 프로젝트에 맞춘 조정. 앞의 규칙을 덮어야 하므로 맨 아래.
    {
        name: 'app/project-rules',
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser, // console, window, alert, fetch ...
            },
        },
        rules: {
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

            // 과제에서 watch / watchEffect 로그를 일부러 찍는다.
            'no-console': 'off',
        },
    },

    // 6) practice/ 는 문법 연습용 폴더라 컴포넌트 이름 규칙을 면제한다.
    //    exercise/ 와 views/ 에는 그대로 적용된다.
    {
        name: 'app/practice-relaxed',
        files: ['src/components/practice/**'],
        rules: {
            'vue/multi-word-component-names': 'off',
        },
    },
]
