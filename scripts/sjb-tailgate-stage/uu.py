import sys, pikepdf
with pikepdf.open(sys.argv[1]) as p:
    o = p.pages[0].obj
    print(float(o.UserUnit) if '/UserUnit' in o else 1.0)
