export interface ProgramFile {
  id: string;
  programNumber: number;
  title: string;
  shortTitle: string;
  originalFileName: string;
  mappingNote?: string;
  pdfUrl: string;
  downloadPdfName: string;
  downloadCName: string;
  topic: string;
  summary: string;
  keywords: string[];
  code: string;
}

export const PROGRAMS: ProgramFile[] = [
  {
    id: 'program-7',
    programNumber: 7,
    title: 'Infix to Postfix Converter & Validator',
    shortTitle: 'Infix to Postfix',
    originalFileName: 'pro7.pdf',
    pdfUrl: '/assets/aistudio/pro7_92f5d445.pdf',
    downloadPdfName: 'Program_7_pro7.pdf',
    downloadCName: 'program_7_infix_to_postfix.c',
    topic: 'Stacks & Expressions',
    summary: 'Validates bracket matching and operator syntax, then converts infix expressions to postfix notation using a stack.',
    keywords: ['stack', 'infix', 'postfix', 'expression', 'brackets', 'precedence', 'validate', 'pro7'],
    code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

#define MAX 200

int isOpening(char ch) {
    return (ch == '(' || ch == '{' || ch == '[');
}

int isClosing(char ch) {
    return (ch == ')' || ch == '}' || ch == ']');
}

int matchPair(char open, char close) {
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

int getPrecedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int validateExpression(char *exp) {
    char stack[MAX];
    int top = -1, expectOperand = 1;

    for (int i = 0; exp[i] != '\\0'; i++) {
        char ch = exp[i];
        if (isspace(ch)) continue;

        if (isalnum(ch)) {
            if (!expectOperand) return 0;
            expectOperand = 0;
        }
        else if (isOpening(ch)) {
            if (!expectOperand) return 0;
            stack[++top] = ch;
        }
        else if (isClosing(ch)) {
            if (expectOperand || top == -1 || !matchPair(stack[top], ch)) return 0;
            top--;
        }
        else if (strchr("+-*/%^", ch)) {
            if (expectOperand) return 0;
            expectOperand = 1;
        } else {
            return 0;
        }
    }
    return (top == -1 && !expectOperand);
}

void infixToPostfix(char *infix, char *postfix) {
    char stack[MAX];
    int top = -1, k = 0;

    for (int i = 0; infix[i] != '\\0'; i++) {
        char ch = infix[i];
        if (isspace(ch)) continue;

        if (isalnum(ch)) {
            postfix[k++] = ch;
        }
        else if (isOpening(ch)) {
            stack[++top] = ch;
        }
        else if (isClosing(ch)) {
            while (top != -1 && !isOpening(stack[top])) {
                postfix[k++] = stack[top--];
            }
            if (top != -1) top--; // Pop the opening bracket
        }
        else if (strchr("+-*/%^", ch)) {
            while (top != -1 && !isOpening(stack[top]) && getPrecedence(stack[top]) >= getPrecedence(ch)) {
                if (ch == '^' && stack[top] == '^') break;
                postfix[k++] = stack[top--];
            }
            stack[++top] = ch;
        }
    }

    while (top != -1) {
        postfix[k++] = stack[top--];
    }
    postfix[k] = '\\0';
}

int main() {
    char infix[MAX], postfix[MAX];
    printf("Enter Infix Expression: ");
    if (fgets(infix, sizeof(infix), stdin) != NULL) {
        infix[strcspn(infix, "\\r\\n")] = 0;
    }

    if (!validateExpression(infix)) {
        printf("Invalid Infix Expression!\\n");
    } else {
        printf("Syntax Status: VALID\\n");
        infixToPostfix(infix, postfix);
        printf("Postfix Expression: %s\\n", postfix);
    }
    return 0;
}`,
  },
  {
    id: 'program-8',
    programNumber: 8,
    title: 'Student Records Linked List',
    shortTitle: 'Student Linked List',
    originalFileName: 'program 8(2).pdf',
    mappingNote: 'Mapped from program 8(2).pdf as Program 8',
    pdfUrl: '/assets/aistudio/program_8__2__af520e18.pdf',
    downloadPdfName: 'Program_8_program_8(2).pdf',
    downloadCName: 'program_8_student_linked_list.c',
    topic: 'Singly Linked List',
    summary: 'Manages student records (USN, name, semester, department) with add, display, filter by semester, insert after name, and delete operations.',
    keywords: ['linked list', 'student', 'usn', 'semester', 'node', 'malloc', 'insert', 'delete', 'program 8(2)'],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct node {
    char usn[20], name[30], dept[20];
    int sem;
    struct node *next;
} *head = NULL, *p, *q;

struct node *create() {
    p = malloc(sizeof(struct node));
    if (!p) return NULL;
    printf("Enter USN Name Sem Dept: ");
    scanf("%19s %29s %d %19s",
          p->usn, p->name, &p->sem, p->dept);
    p->next = NULL;
    return p;
}

void display(int s) {
    for (p = head; p; p = p->next)
        if (s == 0 || p->sem == s)
            printf("%s %s %d %s\\n",
                   p->usn, p->name, p->sem, p->dept);
}

int main() {
    int ch, s;
    char key[30];
    struct node *prev;

    while (1) {
        printf("\\n1.Add 2.Display 3.Semester");
        printf("\\n4.Insert 5.Delete 6.Exit\\n");
        if (scanf("%d", &ch) != 1) break;

        switch (ch) {
            case 1:
                if (create()) {
                    p->next = head;
                    head = p;
                }
                break;

            case 2:
                display(0);
                break;

            case 3:
                printf("Semester: ");
                scanf("%d", &s);
                display(s);
                break;

            case 4:
                printf("Insert after name: ");
                scanf("%29s", key);
                for (q = head; q && strcmp(q->name,key); q=q->next);
                if (q && create()) {
                    p->next = q->next;
                    q->next = p;
                } else if (!q) printf("Not found\\n");
                break;

            case 5:
                printf("1.USN 2.Name: ");
                scanf("%d", &s);
                if (s != 1 && s != 2) break;
                printf("Enter value: ");
                scanf("%29s", key);
                prev = NULL;
                for (p = head; p; prev=p, p=p->next) {
                    if ((s==1 && !strcmp(p->usn,key)) ||
                        (s==2 && !strcmp(p->name,key))) {
                        if (prev) prev->next = p->next;
                        else head = p->next;
                        free(p);
                        break;
                    }
                }
                break;

            case 6:
                while (head) {
                    p = head;
                    head = head->next;
                    free(p);
                }
                return 0;
        }
    }
    return 0;
}`,
  },
  {
    id: 'program-9',
    programNumber: 9,
    title: 'Machine Part Management System',
    shortTitle: 'Machine Parts',
    originalFileName: 'pro 8.pdf',
    mappingNote: 'Mapped from pro 8.pdf as Program 9',
    pdfUrl: '/assets/aistudio/pro_8_12d580d5.pdf',
    downloadPdfName: 'Program_9_pro_8.pdf',
    downloadCName: 'program_9_machine_parts.c',
    topic: 'Dynamic Memory & Structs',
    summary: 'Dynamically stores, searches, and removes machine part records using realloc and heap-allocated strings.',
    keywords: ['machine part', 'realloc', 'strdup', 'dynamic array', 'struct', 'inventory', 'pro 8', 'pro8'],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *pno, *pname, *mno, *desc;
} part;

void display(part p) {
    printf("\\nPart Number: %s\\nPart Name: %s\\nModel Number: %s\\nDescription: %s\\n",
           p.pno, p.pname, p.mno, p.desc);
}

char *get(char *s) {
    char v[1024];
    printf("Enter %s: ", s);
    scanf(" %1023[^\\n]", v);
    return strdup(v);
}

void add(part *p) {
    p->pno = get("Part Number");
    p->pname = get("Part Name");
    p->mno = get("Model Number");
    p->desc = get("Description");
}

void release(part p) {
    free(p.pno); free(p.pname);
    free(p.mno); free(p.desc);
}

int find(part *p, int n, int search) {
    char q[1024];
    printf("Enter Part / Model Number to %s: ", search ? "search" : "remove");
    scanf(" %1023[^\\n]", q);

    for (int i = 0; i < n; i++)
        if (!strcmp(q, p[i].pno) || !strcmp(q, p[i].mno)) {
            printf("\\n%s Part:\\n", search ? "Found" : "Removing");
            display(p[i]);
            if (!search) {
                release(p[i]);
                p[i] = p[n - 1];
            }
            return 1;
        }

    printf("Part / Model Number not found!\\n");
    return 0;
}

int main() {
    part *p = NULL;
    int n = 0, ch;

    while (1) {
        printf("\\nMachine Part Management System\\n"
               "1. Add Part\\n2. Remove Part\\n3. Search Part\\n4. Exit\\nChoice: ");
        scanf("%d", &ch);

        switch (ch) {
            case 1:
                p = realloc(p, sizeof(part) * (n + 1));
                add(&p[n++]);
                break;

            case 2:
                if (n && find(p, n, 0))
                    p = realloc(p, sizeof(part) * --n);
                else if (!n) puts("No Parts exist!");
                break;

            case 3:
                if (n) find(p, n, 1);
                else puts("No Parts exist!");
                break;

            case 4:
                for (int i = 0; i < n; i++) release(p[i]);
                free(p);
                return 0;

            default:
                puts("Invalid choice!");
        }
    }
}`,
  },
  {
    id: 'program-10',
    programNumber: 10,
    title: 'Binary Search Tree Operations',
    shortTitle: 'Binary Search Tree',
    originalFileName: 'pro 10.pdf',
    pdfUrl: '/assets/aistudio/pro_10_df94ab9d.pdf',
    downloadPdfName: 'Program_10_pro_10.pdf',
    downloadCName: 'program_10_binary_search_tree.c',
    topic: 'Trees & Traversals',
    summary: 'Implements a Binary Search Tree supporting key-info insertion, duplicate checks, inorder and preorder traversals, and key lookup.',
    keywords: ['bst', 'binary search tree', 'tree', 'inorder', 'preorder', 'traversal', 'search', 'node', 'pro 10'],
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int key;
    char info[100];
    struct Node *left, *right;
} Node;

Node* insert(Node *r, int key, char info[]) {
    if (r == NULL) {
        r = malloc(sizeof(Node));
        if (r == NULL) exit(1);
        r->key = key;
        strcpy(r->info, info);
        r->left = r->right = NULL;
        printf("Inserted successfully\\n");
    }
    else if (key < r->key)
        r->left = insert(r->left, key, info);
    else if (key > r->key)
        r->right = insert(r->right, key, info);
    else
        printf("Duplicate key!\\n");
    return r;
}

void inorder(Node *r) {
    if (r == NULL) return;
    inorder(r->left);
    printf("%d %s\\n", r->key, r->info);
    inorder(r->right);
}

void preorder(Node *r) {
    if (r == NULL) return;
    printf("%d %s\\n", r->key, r->info);
    preorder(r->left);
    preorder(r->right);
}

Node* search(Node *r, int key) {
    if (r == NULL || r->key == key) return r;
    if (key < r->key) return search(r->left, key);
    return search(r->right, key);
}

void freeTree(Node *r) {
    if (r == NULL) return;
    freeTree(r->left);
    freeTree(r->right);
    free(r);
}

int main() {
    Node *root = NULL, *p;
    int ch, key;
    char info[100];

    while (1) {
        printf("\\n1.Insert  2.Inorder  3.Preorder"
               "\\n4.Search  5.Exit\\nChoice: ");
        if (scanf("%d", &ch) != 1 || ch == 5) break;

        switch (ch) {
            case 1:
                printf("Enter key and information: ");
                if (scanf("%d %99[^\\n]", &key, info) == 2)
                    root = insert(root, key, info);
                break;
            case 2:
                if (root) inorder(root);
                else printf("Tree is empty\\n");
                break;
            case 3:
                if (root) preorder(root);
                else printf("Tree is empty\\n");
                break;
            case 4:
                printf("Enter key: ");
                if (scanf("%d", &key) != 1) break;
                p = search(root, key);
                if (p) printf("Found: %d %s\\n", p->key, p->info);
                else printf("Not found\\n");
                break;
            default:
                printf("Invalid choice\\n");
        }
    }
    freeTree(root);
    return 0;
}`,
  },
  {
    id: 'program-11',
    programNumber: 11,
    title: 'Indexed Employee Directory',
    shortTitle: 'Employee Directory',
    originalFileName: 'pro 11.pdf',
    pdfUrl: '/assets/aistudio/pro_11_adc95a46.pdf',
    downloadPdfName: 'Program_11_pro_11.pdf',
    downloadCName: 'program_11_employee_index.c',
    topic: 'Indexing & Binary Search',
    summary: 'Maintains employee records with a sorted primary index for binary search, removal, and case-insensitive department filtering.',
    keywords: ['employee', 'index', 'binary search', 'department', 'directory', 'sorted', 'pro 11'],
    code: `#include <stdio.h>
#include <ctype.h>
#define MAX 100

typedef struct {
    int no;
    char name[50], desig[50], dept[50];
} Employee;

typedef struct { int no, pos; } Index;
Employee e[MAX];
Index idx[MAX];
int total = 0, n = 0;

int search(int no) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int m = (l + r) / 2;
        if (idx[m].no == no) return m;
        if (idx[m].no < no) l = m + 1;
        else r = m - 1;
    }
    return -1;
}

int same(char *a, char *b) {
    while (*a && *b && tolower((unsigned char)*a) == tolower((unsigned char)*b))
        a++, b++;
    return tolower((unsigned char)*a) == tolower((unsigned char)*b);
}

void display(Employee x) {
    printf("%d | %s | %s | %s\\n", x.no, x.name, x.desig, x.dept);
}

int main(void) {
    int ch, no, p, i, found;
    char dept[50];

    while (1) {
        printf("\\n1.Add  2.Search  3.Remove  4.Department  5.Exit\\nChoice: ");
        if (scanf("%d", &ch) != 1 || ch == 5) break;

        if (ch == 4) {
            printf("Department: ");
            if (scanf(" %49[^\\n]", dept) != 1) break;
            found = 0;
            for (i = 0; i < n; i++)
                if (same(e[idx[i].pos].dept, dept)) {
                    display(e[idx[i].pos]);
                    found = 1;
                }
            if (!found) puts("No employees found.");
            continue;
        }

        if (ch < 1 || ch > 3) { puts("Invalid choice."); continue; }

        printf("Employee number: ");
        if (scanf("%d", &no) != 1) break;
        p = search(no);

        if (ch == 1) {
            if (p != -1) { puts("Employee already exists."); continue; }
            if (total == MAX) { puts("Store full."); continue; }
            e[total].no = no;
            printf("Name: ");
            if (scanf(" %49[^\\n]", e[total].name) != 1) break;
            printf("Designation: ");
            if (scanf(" %49[^\\n]", e[total].desig) != 1) break;
            printf("Department: ");
            if (scanf(" %49[^\\n]", e[total].dept) != 1) break;

            for (i = n; i > 0 && idx[i-1].no > no; i--)
                idx[i] = idx[i-1];

            idx[i] = (Index){no, total++};
            n++;
            puts("Employee added.");
        }
        else if (p == -1) puts("Employee not found.");
        else if (ch == 2) display(e[idx[p].pos]);
        else {
            for (i = p; i < n-1; i++) idx[i] = idx[i+1];
            n--;
            puts("Employee removed.");
        }
    }
    return 0;
}`,
  },
  {
    id: 'program-12',
    programNumber: 12,
    title: 'City Road Network Graph & DFS',
    shortTitle: 'City Graph & DFS',
    originalFileName: 'pro 12.pdf',
    pdfUrl: '/assets/aistudio/pro_12_0782a52c.pdf',
    downloadPdfName: 'Program_12_pro_12.pdf',
    downloadCName: 'program_12_city_graph_dfs.c',
    topic: 'Graphs & DFS Traversal',
    summary: 'Builds an undirected city road adjacency matrix and uses Depth-First Search to list reachable cities and check connectivity.',
    keywords: ['graph', 'dfs', 'city', 'roads', 'adjacency matrix', 'reachable', 'connected', 'pro 12'],
    code: `#include <stdio.h>
#include <string.h>
#define MAX 20

char city[MAX][50];
int a[MAX][MAX], n;

int getCity(void) {
    char name[50];
    if (scanf(" %49[^\\n]", name) != 1) return -1;
    for (int i = 0; i < n; i++)
        if (strcmp(city[i], name) == 0) return i;
    return -1;
}

void dfs(int u, int visited[]) {
    visited[u] = 1;
    for (int i = 0; i < n; i++)
        if (a[u][i] && !visited[i]) dfs(i, visited);
}

int main(void) {
    int ch, roads, u, v, found;
    while (1) {
        int visited[MAX] = {0};
        printf("\\n1.Create 2.Display 3.Reachable 4.Connect 5.Exit\\nChoice: ");
        if (scanf("%d", &ch) != 1 || ch == 5) break;

        if (ch == 1) {
            printf("Number of cities: ");
            if (scanf("%d", &n) != 1) break;
            if (n < 1 || n > MAX) { n = 0; puts("Invalid size"); continue; }
            memset(a, 0, sizeof a);
            puts("Enter city names (one per line):");
            for (int i = 0; i < n; i++)
                if (scanf(" %49[^\\n]", city[i]) != 1) return 0;

            printf("Number of roads: ");
            if (scanf("%d", &roads) != 1) break;
            for (int i = 0; i < roads; i++) {
                puts("Enter two city names (one per line):");
                u = getCity(); v = getCity();
                if (u < 0 || v < 0) puts("Invalid city");
                else a[u][v] = a[v][u] = 1;
            }
        }
        else if (ch < 2 || ch > 4) puts("Invalid choice");
        else if (!n) puts("Create graph first");
        else if (ch == 2) {
            printf("%15s", "");
            for (int i = 0; i < n; i++) printf("%15s", city[i]);
            puts("");
            for (int i = 0; i < n; i++) {
                printf("%15s", city[i]);
                for (int j = 0; j < n; j++) printf("%15d", a[i][j]);
                puts("");
            }
        }
        else {
            printf("Enter starting city: ");
            u = getCity();
            if (u < 0) { puts("Invalid city"); continue; }
            dfs(u, visited);

            if (ch == 3) {
                found = 0;
                for (int i = 0; i < n; i++)
                    if (i != u && visited[i]) { puts(city[i]); found = 1; }
                if (!found) puts("No reachable cities");
            } else {
                printf("Enter destination city: ");
                v = getCity();
                if (v < 0) puts("Invalid city");
                else puts(visited[v] ? "Connected" : "Not connected");
            }
        }
    }
    return 0;
}`,
  },
];
