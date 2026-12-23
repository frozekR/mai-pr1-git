# Практическая работа № 1. Алиасы Git

**Вариант № 6** · [Список алиасов](#команды) · [Проверка расчёта](#проверка-расчёта)

## Команды

| Команда | Полная запись | Что показывает или меняет |
| --- | --- | --- |
| `git st` | `git status --short --branch` | Текущая ветвь и состояние файлов |
| `git ci` | `git commit` | Создаёт коммит из подготовленных изменений |
| `git co` | `git checkout` | Переключает ветвь |
| `git br` | `git branch` | Выводит список локальных ветвей |
| `git df` | `git diff` | Показывает изменения между рабочими файлами и индексом |
| `git lg` | `git log --oneline --decorate --all --graph` | Строит граф истории со ссылками на ветви и теги |
| `git recent` | `git log --oneline -n 5` | Показывает последние пять коммитов |

## Настройка в рабочей копии

Настройки находятся в `.git/config`. В новой копии репозитория их можно добавить из Git Bash.

```bash
git config --local alias.st status
git config --local alias.ci commit
git config --local alias.co checkout
git config --local alias.br branch
git config --local alias.df diff
git config --local alias.lg "log --oneline --decorate --all --graph"
git config --local alias.recent "log --oneline -n 5"
```

Сначала `git st` выводил полный отчёт. Для краткого вывода с именем ветви я изменил значение алиаса.

```bash
git config --local alias.st "status --short --branch"
git st
git recent
```

Параметры можно передать после короткого имени. Например, `git df --stat` даёт сводку по файлам, а `git df --staged` показывает подготовленные изменения. Команда `git br --show-current` выводит имя текущей ветви.

## Проверка расчёта

Запуск из корня проекта с установленным Node.js — `node timer.js`.

В `blocks.txt` записана длительность трёх занятий в минутах (30, 30 и 25), в `pause.txt` — перерыв (5 минут). Между тремя занятиями два перерыва. Результат равен 30 + 30 + 25 + 2 × 5 = **95 минут**. При начале в 09:00 последнее занятие закончится в 10:35. Эти значения записаны в `from.txt` и `to.txt`.

Для общей части использована ветвь `master`. Рабочие ветви на GitHub имеют префикс `pz6/`. В `main` находятся итоговая программа, расписание из двух патчей и этот файл.
