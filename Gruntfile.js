module.exports = function(grunt) {
    // [1] 플러그인 로드 부분에 추가
    grunt.loadNpmTasks('grunt-screeps');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-git'); // 추가됨

    grunt.initConfig({
        // Screeps 업로드 설정
        screeps: {
            options: {
                email: 'gy03098@naver.com',
                token: 'b69755a6-4a58-48d9-9b6b-9d17e4d0233e',
                branch: 'default',
            },
            dist: {
                src: ['*.js']
            }
        },

        // [2] Git 커밋 및 푸시 설정 추가
        gitcommit: {
            task: {
                options: {
                    message: 'Auto-update Screeps: ' + new Date().toLocaleString(),
                    noVerify: true
                },
                files: {
                    src: ['.'] // 변경된 모든 파일 대상
                }
            }
        },
        gitpush: {
            task: {
                options: {
                    remote: 'origin',
                    branch: 'master' // 깃허브 기본 브랜치명 확인 (master 또는 main)
                }
            }
        },

        // [3] Watch 설정 수정
        watch: {
            scripts: {
                files: ['*.js'],
                // 파일 저장 시 screeps 업로드 후 git 커밋과 푸시를 순차적으로 실행
                tasks: ['screeps', 'gitcommit', 'gitpush'], 
                options: {
                    spawn: false,
                },
            },
        }
    });

    grunt.registerTask('default', ['watch']);
};